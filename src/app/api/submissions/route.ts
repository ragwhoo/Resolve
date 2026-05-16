import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth } from "@/lib/auth-utils";
import { executeCode } from "@/lib/judge0";

export async function POST(request: Request) {
  const user = await getSessionUser();
  const authError = requireAuth(user);
  if (authError) return authError;

  const { problemId, code, language } = await request.json();

  if (!problemId || !code || !language) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const problem = await prisma.problem.findUnique({ where: { id: problemId } });
  if (!problem) {
    return NextResponse.json({ error: "Problem not found" }, { status: 404 });
  }

  let testCases: { input: string; expectedOutput: string }[];
  try {
    testCases = JSON.parse(problem.testCases);
  } catch {
    return NextResponse.json({ error: "Invalid test cases" }, { status: 500 });
  }

  let allPassed = true;
  let maxTime = 0;
  const results: { input: string; expected: string; actual: string; error: string; pass: boolean }[] = [];

  for (const tc of testCases) {
    const { output, error, time } = await executeCode(code, language, tc.input);
    if (time !== null && time > maxTime) maxTime = time;

    const pass = !error && output.trim() === tc.expectedOutput.trim();
    if (!pass) allPassed = false;

    results.push({
      input: tc.input,
      expected: tc.expectedOutput,
      actual: output,
      error,
      pass,
    });
  }

  const submission = await prisma.submission.create({
    data: {
      userId: user!.id,
      problemId,
      code,
      language,
      status: allPassed ? "PASS" : "FAIL",
      results: JSON.stringify(results),
      executionTimeMs: maxTime > 0 ? Math.round(maxTime) : null,
    },
  });

  return NextResponse.json({
    id: submission.id,
    status: submission.status,
    results,
    executionTimeMs: submission.executionTimeMs,
  });
}
