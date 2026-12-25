import { getNotesBatch } from "@/services/notion.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const after = searchParams.get("after");
  const pageParam = searchParams.get("page");
  const page = pageParam ? Number.parseInt(pageParam, 10) : undefined;

  if (!after && (!page || Number.isNaN(page) || page < 1)) {
    return Response.json({ error: "Missing cursor or page" }, { status: 400 });
  }
  try {
    return Response.json(await getNotesBatch(after ?? undefined, page));
  } catch (error) {
    console.error("Unable to load notebooks", error);
    return Response.json(
      { error: "Unable to load notebooks" },
      { status: 503 },
    );
  }
}
