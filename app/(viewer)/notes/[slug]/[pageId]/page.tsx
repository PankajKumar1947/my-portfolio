import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotePageViewer } from "../_components/note-page-viewer";
import {
  getNotionNoteBySlug,
  getNotionNotePageContent,
} from "@/services/notion.service";
import { profile } from "@/config";

export const revalidate = 60;

const fetchNoteBySlug = cache(async (slug: string) => getNotionNoteBySlug(slug));
const fetchNotePageContent = cache(async (pageId: string) =>
  getNotionNotePageContent(pageId),
);

interface NotePageProps {
  params: Promise<{ slug: string; pageId: string }>;
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await fetchNoteBySlug(slug);

  if (!note) {
    return { title: "Note Not Found" };
  }

  const title = note.title;
  const description =
    note.description || `Read "${note.title}" — notes by ${profile.name}`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug, pageId } = await params;
  const note = await fetchNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const content = await fetchNotePageContent(pageId);

  return <NotePageViewer note={note} initialPageId={pageId} content={content} />;
}
