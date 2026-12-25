export interface BlogPost {
  id: string;
  title: string;
  brief: string;
  slug: string;
  coverImage: {
    url: string;
  } | null;
  publishedAt: string;
  readTimeInMinutes: number;
  views: number;
  reactionCount: number;
  responseCount: number;
  content?: {
    markdown: string;
    html?: string;
  };
}

export interface NotionNotePage {
  _id: string;
  noteId?: string;
  title: string;
  content?: string;
  order: number;
}

export interface NotionNote {
  _id: string;
  title: string;
  slug: string;
  description: string;
  pages: NotionNotePage[];
  status: "published";
  createdAt: string;
  updatedAt: string;
}

export const NOTES_BATCH_SIZE = 10;

export interface NoteSummary extends Pick<
  NotionNote,
  "_id" | "title" | "slug" | "createdAt"
> {
  pageCount: number;
  firstPageId?: string;
}

export interface NotesBatch {
  notes: NoteSummary[];
  nextCursor: string | null;
  totalPages: number;
}
