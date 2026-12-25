import {
  blogParentId,
  notesParentId,
  notionToken,
  notion,
  n2m,
  cacheGetOrFetch,
  getCachedBlocksChildrenList,
  getCachedPageRetrieve,
  slugify,
  mapPageToPost,
} from "@/lib/notion-utils";
import { collectPaginatedAPI, isFullBlock } from "@notionhq/client";
import {
  NOTES_BATCH_SIZE,
  type BlogPost,
  type NotionNote,
  type NotesBatch,
} from "@/types/notion.types";

export const getNotionPosts = async (): Promise<BlogPost[]> => {
  if (!notionToken || !blogParentId) {
    console.warn("NOTION_TOKEN or NOTION_BLOG_PAGE_ID is not set.");
    return [];
  }

  return cacheGetOrFetch("all-notion-posts", async () => {
    try {
      try {
        const dbResponse = await (notion.databases as any).query({
          database_id: blogParentId,
          filter: {
            or: [
              { property: "Status", status: { equals: "Published" } },
              { property: "Status", select: { equals: "Published" } },
            ],
          },
        });

        return dbResponse.results
          .map(mapPageToPost)
          .sort(
            (a: BlogPost, b: BlogPost) =>
              new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
      } catch (dbError: any) {
        // Fall back to child pages when the ID is a page, not a database
        const blockResponse = await getCachedBlocksChildrenList(blogParentId);
        const childPageBlocks = blockResponse.results.filter(
          (block: any) => block.type === "child_page"
        );

        const posts = await Promise.all(
          childPageBlocks.map(async (block: any) => {
            try {
              const pageDetails = await getCachedPageRetrieve(block.id);
              return mapPageToPost(pageDetails);
            } catch (pageError) {
              console.error(
                `Error retrieving child page details for block ${block.id}:`,
                pageError
              );
              return null;
            }
          })
        );

        return posts
          .filter((post): post is BlogPost => post !== null)
          .sort(
            (a, b) =>
              new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
      }
    } catch (error) {
      console.error("Error fetching Notion posts:", error);
      return [];
    }
  });
};

export const getNotionPost = async (slug: string): Promise<BlogPost | null> => {
  if (!notionToken || !blogParentId) return null;

  try {
    const posts = await getNotionPosts();
    const matchingPost = posts.find((p) => p.slug === slug);
    if (!matchingPost) return null;

    return cacheGetOrFetch(`post-content-${matchingPost.id}`, async () => {
      const mdblocks = await n2m.pageToMarkdown(matchingPost.id);
      const mdString = n2m.toMarkdownString(mdblocks);
      const markdown = mdString.parent || "";
      const wordCount = markdown.split(/\s+/).length;

      return {
        ...matchingPost,
        readTimeInMinutes: Math.max(1, Math.ceil(wordCount / 225)),
        content: { markdown },
      };
    });
  } catch (error) {
    console.error(`Error fetching Notion post for slug "${slug}":`, error);
    return null;
  }
};

async function childPages(blockId: string) {
  return cacheGetOrFetch(`note-children-${blockId}`, async () => {
    const blocks = await collectPaginatedAPI(notion.blocks.children.list, {
      block_id: blockId,
      page_size: 100,
    });
    return blocks.flatMap((block) =>
      isFullBlock(block) && block.type === "child_page" ? [block] : [],
    );
  });
}

// Notion lists blocks in document order. Sort the index before paging so newer
// notebooks always appear first, even when the parent spans multiple requests.
export async function getNotionNotes() {
  if (!notionToken || !notesParentId) return [];
  const blocks = await childPages(notesParentId);
  return blocks
    .map((block) => ({
      _id: block.id,
      title: block.child_page.title || "Untitled Note",
      slug: slugify(block.child_page.title || "Untitled Note"),
      createdAt: block.created_time,
      updatedAt: block.last_edited_time,
      hasChildren: block.has_children,
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getNotesBatch(
  after?: string,
  page?: number,
): Promise<NotesBatch> {
  const index = await getNotionNotes();
  const totalPages = Math.max(1, Math.ceil(index.length / NOTES_BATCH_SIZE));
  const start =
    page && page >= 1
      ? (page - 1) * NOTES_BATCH_SIZE
      : after
        ? index.findIndex((note) => note._id === after) + 1
        : 0;
  if (after && !page && !start) throw new Error("Notebook cursor expired");
  const batch = index.slice(start, start + NOTES_BATCH_SIZE);
  const notes = await Promise.all(
    batch.map(async ({ _id, title, slug, createdAt, hasChildren }) => {
      const pages = hasChildren ? await childPages(_id) : [];
      return {
        _id,
        title,
        slug,
        createdAt,
        pageCount: pages.length,
        firstPageId: pages[0]?.id,
      };
    }),
  );
  return {
    notes,
    nextCursor:
      start + batch.length < index.length ? batch[batch.length - 1]._id : null,
    totalPages,
  };
}

export async function getNotionNoteBySlug(
  slug: string,
): Promise<NotionNote | null> {
  const index = await getNotionNotes();
  const found = index.find((note) => note.slug === slug);
  if (!found) return null;

  const blocks = found.hasChildren ? await childPages(found._id) : [];
  return {
    ...found,
    description: "Study notes and references.",
    status: "published",
    pages: blocks.map((block, i) => ({
      _id: block.id,
      noteId: found._id,
      title: block.child_page.title || `Page ${i + 1}`,
      order: i + 1,
    })),
  };
}

export const getNotionNotePageContent = async (
  pageId: string,
): Promise<string> => {
  if (!notionToken) return "";

  return cacheGetOrFetch(`note-page-content-${pageId}`, async () => {
    try {
      const mdblocks = await n2m.pageToMarkdown(pageId);
      const mdString = n2m.toMarkdownString(mdblocks);
      return mdString.parent || "";
    } catch (err) {
      console.error(`Error converting page ${pageId} to markdown:`, err);
      return "";
    }
  });
};
