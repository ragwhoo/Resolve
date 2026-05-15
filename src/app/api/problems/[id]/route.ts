import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth, requireAdmin } from "@/lib/auth-utils";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getSessionUser();
  const authError = requireAuth(user) ?? requireAdmin(user);
  if (authError) return authError;

  const { id } = await params;

  await prisma.problem.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
