import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth, requireAdmin } from "@/lib/auth-utils";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  const authError = requireAuth(user) ?? requireAdmin(user);
  if (authError) return authError;

  const { id } = await params;
  const { title, youtubeUrl, order } = await request.json();

  if (!title || !youtubeUrl) {
    return NextResponse.json(
      { error: "Title and YouTube URL are required" },
      { status: 400 },
    );
  }

  const course = await prisma.course.findUnique({ where: { id } });
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  const video = await prisma.video.create({
    data: {
      title,
      youtubeUrl,
      order: order ?? 0,
      courseId: id,
    },
  });

  return NextResponse.json(video, { status: 201 });
}
