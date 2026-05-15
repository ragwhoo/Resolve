import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth, requireAdmin } from "@/lib/auth-utils";

export async function GET() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { videos: true } } },
  });
  return NextResponse.json(courses);
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  const authError = requireAuth(user) ?? requireAdmin(user);
  if (authError) return authError;

  const { title, description } = await request.json();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const course = await prisma.course.create({
    data: {
      title,
      description: description ?? null,
      creatorId: user!.id,
    },
  });

  return NextResponse.json(course, { status: 201 });
}
