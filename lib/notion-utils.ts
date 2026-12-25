import { articlePreviews } from "@/lib/content/blog";
import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";
import type { BlogPost } from "@/types/notion.types";

export const notionToken = process.env.NOTION_TOKEN;

export function sanitizeNotionId(id: string): string {
  let cleaned = id.trim();
  if (cleaned.includes("/")) {
    const parts = cleaned.split("/");
    cleaned = parts[parts.length - 1];
  }
  if (cleaned.includes("?")) {
    cleaned = cleaned.split("?")[0];
  }
  const hex32Match = cleaned.match(/[a-f0-9]{32}/i);
  if (hex32Match) return hex32Match[0];
  const uuidMatch = cleaned.match(
    /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/i
  );
  return uuidMatch ? uuidMatch[0] : cleaned;
}

export const blogParentId = process.env.NOTION_BLOG_PAGE_ID
  ? sanitizeNotionId(process.env.NOTION_BLOG_PAGE_ID)
  : "";

export const notesParentId = process.env.NOTION_NOTES_PARENT_ID
  ? sanitizeNotionId(process.env.NOTION_NOTES_PARENT_ID)
  : "";

export const notion = new Client({ auth: notionToken || "" });
export const n2m = new NotionToMarkdown({ notionClient: notion });

const memoryCache = new Map<string, { data: unknown; timestamp: number }>();
const inflightRequests = new Map<string, Promise<unknown>>();
const CACHE_TTL_MS = 60 * 1000;

export async function cacheGetOrFetch<T>(
  key: string,
  fetchFn: () => Promise<T>,
  ttl = CACHE_TTL_MS
): Promise<T> {
  const cached = memoryCache.get(key);
  const now = Date.now();
  if (cached && now - cached.timestamp < ttl) {
    return cached.data as T;
  }

  const inflight = inflightRequests.get(key);
  if (inflight) {
    return inflight as Promise<T>;
  }

  const promise = fetchFn()
    .then((data) => {
      memoryCache.set(key, { data, timestamp: Date.now() });
      return data;
    })
    .finally(() => {
      inflightRequests.delete(key);
    });

  inflightRequests.set(key, promise);
  return promise;
}

export const getCachedBlocksChildrenList = async (blockId: string): Promise<any> =>
  cacheGetOrFetch(`blocks-children-${blockId}`, () =>
    notion.blocks.children.list({ block_id: blockId, page_size: 100 })
  );

export const getCachedPageRetrieve = async (pageId: string): Promise<any> =>
  cacheGetOrFetch(`page-retrieve-${pageId}`, () =>
    notion.pages.retrieve({ page_id: pageId })
  );

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractTextFromRichText(property: any): string {
  if (!property) return "";
  if (property.type === "rich_text" && Array.isArray(property.rich_text)) {
    return property.rich_text.map((t: any) => t.plain_text).join("");
  }
  if (property.type === "formula" && property.formula) {
    return property.formula.string || "";
  }
  return "";
}

export function mapPageToPost(page: any): BlogPost {
  let title = "Untitled";
  if (page.properties) {
    const titleProp = Object.values(page.properties).find(
      (p: any) => p.type === "title"
    ) as any;
    if (titleProp && Array.isArray(titleProp.title)) {
      title = titleProp.title.map((t: any) => t.plain_text).join("");
    }
  }

  let slug = slugify(title);
  let brief = "";
  let publishedAt = page.created_time || new Date().toISOString();

  if (page.properties) {
    const slugProp = Object.entries(page.properties).find(([key]) =>
      /slug/i.test(key)
    )?.[1];
    if (slugProp) {
      const slugVal = extractTextFromRichText(slugProp);
      if (slugVal) slug = slugVal;
    }

    const summaryProp = Object.entries(page.properties).find(([key]) =>
      /summary|brief|description/i.test(key)
    )?.[1];
    if (summaryProp) {
      const summaryVal = extractTextFromRichText(summaryProp);
      if (summaryVal) brief = summaryVal;
    }

    const dateProp = Object.entries(page.properties).find(([key]) =>
      /date|publish/i.test(key)
    )?.[1] as any;
    if (dateProp && dateProp.type === "date" && dateProp.date?.start) {
      publishedAt = dateProp.date.start;
    }
  }

  let coverUrl: string | null = null;
  if (page.cover?.type === "external") {
    coverUrl = page.cover.external.url;
  } else if (page.cover?.type === "file") {
    coverUrl = page.cover.file.url;
  }

  return {
    id: page.id,
    title,
    brief: brief.trim() || articlePreviews[slug]?.summary || "",
    slug,
    coverImage: coverUrl ? { url: coverUrl } : null,
    publishedAt,
    readTimeInMinutes: articlePreviews[slug]?.minutes ?? 0,
    views: 0,
    reactionCount: 0,
    responseCount: 0,
  };
}
