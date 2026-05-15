"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import CodeEditor from "@/components/CodeEditor";

const difficultyColors: Record<string, string> = {
  EASY: "text-green-600 bg-green-50 border-green-200",
  MEDIUM: "text-yellow-600 bg-yellow-50 border-yellow-200",
  HARD: "text-red-600 bg-red-50 border-red-200",
};

export default function ProblemSolvePage() {
  const params = useParams();
  const [problem, setProblem] = useState<any>(null);
  const [code, setCode] = useState("");
  const [results, setResults] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/problems/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        setProblem(data);
        setCode(data.boilerplateCode || "");
      });
  }, [params.id]);

  const handleChange = useCallback((value: string) => {
    setCode(value);
  }, []);

  async function handleSubmit() {
    setSubmitting(true);
    setResults(null);
    setStatus(null);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemId: params.id,
          code,
          language: problem?.language ?? "javascript",
        }),
      });

      const data = await res.json();
      setResults(data.results);
      setStatus(data.status);
    } catch {
      setStatus("ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  if (!problem) {
    return <div className="text-zinc-500 text-center py-20">Loading...</div>;
  }

  const badgeColor = difficultyColors[problem.difficulty] ?? "text-zinc-600 bg-zinc-50 border-zinc-200";

  return (
    <div className="flex gap-6 h-[calc(100vh-7rem)]">
      <div className="w-1/2 flex flex-col gap-4 overflow-y-auto">
        <div>
          <h1 className="text-2xl font-bold">{problem.title}</h1>
          <span
            className={`inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full border ${badgeColor}`}
          >
            {problem.difficulty}
          </span>
        </div>

        <div className="text-sm text-zinc-700 leading-relaxed space-y-2">
          {problem.description.split("\n").map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {results && (
          <div className="space-y-2">
            <h2 className="font-semibold text-base">
              Results:{" "}
              <span
                className={
                  status === "PASS" ? "text-green-600" : "text-red-600"
                }
              >
                {status}
              </span>
            </h2>
            {results.map((r: any, i: number) => (
              <div
                key={i}
                className={`p-3 rounded border text-sm ${
                  r.passed
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="font-medium mb-1">
                  {r.passed ? "✓" : "✗"} Test Case {i + 1}
                </div>
                {!r.passed && (
                  <div className="text-xs space-y-1">
                    {r.error ? (
                      <div className="text-red-600">Error: {r.error}</div>
                    ) : (
                      <>
                        <div>
                          <span className="font-medium">Expected:</span>{" "}
                          <code className="bg-zinc-100 px-1 rounded">
                            {r.expectedOutput}
                          </code>
                        </div>
                        <div>
                          <span className="font-medium">Actual:</span>{" "}
                          <code className="bg-zinc-100 px-1 rounded">
                            {r.actualOutput}
                          </code>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-1/2 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase text-zinc-500">
            {problem.language}
          </span>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-4 py-1.5 text-sm font-medium bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {submitting ? "Running..." : "Run"}
          </button>
        </div>
        <CodeEditor
          code={code}
          onChange={handleChange}
          language={problem.language}
        />
      </div>
    </div>
  );
}
