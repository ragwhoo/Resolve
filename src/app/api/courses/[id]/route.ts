import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth, requireAdmin } from "@/lib/auth-utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      videos: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  return NextResponse.json(course);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  const authError = requireAuth(user) ?? requireAdmin(user);
  if (authError) return authError;

  const { id } = await params;
  const { title, description } = await request.json();

  const course = await prisma.course.update({
    where: { id },
    data: { title, description },
  });

  return NextResponse.json(course);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  const authError = requireAuth(user) ?? requireAdmin(user);
  if (authError) return authError;

  const { id } = await params;

  await prisma.course.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
