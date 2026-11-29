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
import type { BlogPost, NotionNote, NotionNotePage } from "@/types/notion.types";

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

export const getNotionNotes = async (): Promise<NotionNote[]> => {
  if (!notionToken || !notesParentId) {
    console.warn("NOTION_TOKEN or NOTION_NOTES_PARENT_ID is not set.");
    return [];
  }

  return cacheGetOrFetch("all-notion-notes", async () => {
    try {
      const blockResponse = await getCachedBlocksChildrenList(notesParentId);
      const childPageBlocks = blockResponse.results.filter(
        (block: any) => block.type === "child_page"
      );

      const notes: NotionNote[] = await Promise.all(
        childPageBlocks.map(async (block: any) => {
          const title = block.child_page?.title || "Untitled Note";
          const createdAt = block.created_time || new Date().toISOString();
          const updatedAt = block.last_edited_time || createdAt;

          let pagesList: NotionNotePage[] = [];
          if (block.has_children) {
            try {
              const pagesBlockResponse = await getCachedBlocksChildrenList(block.id);
              const subPageBlocks = pagesBlockResponse.results.filter(
                (subBlock: any) => subBlock.type === "child_page"
              );
              pagesList = subPageBlocks.map((subBlock: any, index: number) => ({
                _id: subBlock.id,
                noteId: block.id,
                title: subBlock.child_page?.title || `Page ${index + 1}`,
                order: index + 1,
              }));
            } catch (err) {
              console.error(`Error fetching child pages for block ${block.id}:`, err);
            }
          }

          return {
            _id: block.id,
            title,
            slug: slugify(title),
            description: "Study notes and references.",
            pages: pagesList,
            status: "published" as const,
            createdAt,
            updatedAt,
          };
        })
      );

      return notes.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } catch (error) {
      console.error("Error fetching Notion notes:", error);
      return [];
    }
  });
};

export const getNotionNoteBySlug = async (
  slug: string
): Promise<NotionNote | null> => {
  if (!notionToken || !notesParentId) return null;

  try {
    const notes = await getNotionNotes();
    const found = notes.find((n) => n.slug === slug);
    if (!found) return null;

    return cacheGetOrFetch(`note-slug-details-${found._id}`, async () => {
      const pagesBlockResponse = await getCachedBlocksChildrenList(found._id);
      const subPageBlocks = pagesBlockResponse.results.filter(
        (subBlock: any) => subBlock.type === "child_page"
      );

      const pagesList: NotionNotePage[] = subPageBlocks.map(
        (subBlock: any, index: number) => ({
          _id: subBlock.id,
          noteId: found._id,
          title: subBlock.child_page?.title || `Page ${index + 1}`,
          order: index + 1,
        })
      );

      return { ...found, pages: pagesList };
    });
  } catch (err) {
    console.error(`Error fetching note pages details for slug ${slug}:`, err);
    return null;
  }
};

export const getNotionNotePageContent = async (
  pageId: string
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
