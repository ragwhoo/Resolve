import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

const difficultyColors: Record<string, string> = {
  EASY: "text-green-600",
  MEDIUM: "text-yellow-600",
  HARD: "text-red-600",
};

export default async function ProblemsPage() {
  const problems = await prisma.problem.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Coding Problems</h1>
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        {problems.map((problem, idx) => (
          <Link
            key={problem.id}
            href={`/problems/${problem.id}`}
            className={`flex items-center justify-between p-4 hover:bg-gray-50 transition ${
              idx < problems.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-lg text-gray-400">{idx + 1}.</span>
              <div>
                <span className="font-medium">{problem.title}</span>
                <span className="text-sm text-gray-500 ml-2">{problem.language}</span>
              </div>
            </div>
            <span className={`text-sm font-medium ${difficultyColors[problem.difficulty]}`}>
              {problem.difficulty}
            </span>
          </Link>
        ))}
        {problems.length === 0 && (
          <p className="p-6 text-gray-500 text-center">No problems yet. Add some from the Admin panel.</p>
        )}
      </div>
    </div>
  );
}
