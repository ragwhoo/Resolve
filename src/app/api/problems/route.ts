import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth, requireAdmin } from "@/lib/auth-utils";

export async function GET() {
  const problems = await prisma.problem.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(problems);
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  const authError = requireAuth(user) ?? requireAdmin(user);
  if (authError) return authError;

  const { title, description, category, difficulty, language, boilerplateCode, testCases } =
    await request.json();

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const problem = await prisma.problem.create({
    data: {
      title,
      description: description ?? "",
      category: category ?? null,
      difficulty: difficulty ?? "EASY",
      language: language ?? "javascript",
      boilerplateCode: boilerplateCode ?? "",
      testCases: testCases ?? "[]",
    },
  });

  return NextResponse.json(problem, { status: 201 });
}
