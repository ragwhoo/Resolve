import { prisma } from "@/lib/prisma";
import { ProblemList } from "./problem-list";

export const dynamic = "force-dynamic";

export default async function ProblemsPage() {
  const problems = await prisma.problem.findMany({
    orderBy: { createdAt: "desc" },
  });

  const categories = [...new Set(problems.map((p) => p.category).filter(Boolean))].sort() as string[];

  return <ProblemList problems={JSON.parse(JSON.stringify(problems))} categories={categories} />;
}
