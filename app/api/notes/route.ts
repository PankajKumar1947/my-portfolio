import { getNotesBatch } from "@/services/notion.service";

export async function GET(request: Request) {
  const after = new URL(request.url).searchParams.get("after");
  if (!after)
    return Response.json({ error: "Missing cursor" }, { status: 400 });
  try {
    return Response.json(await getNotesBatch(after));
  } catch (error) {
    console.error("Unable to load notebooks", error);
    return Response.json(
      { error: "Unable to load notebooks" },
      { status: 503 },
    );
  }
}
