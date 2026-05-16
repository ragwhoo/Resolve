"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const difficultyColors: Record<string, string> = {
  EASY: "text-body-strong bg-hairline border-hairline rounded-sm",
  MEDIUM: "text-body-strong bg-hairline border-hairline rounded-sm",
  HARD: "text-body-strong bg-hairline border-hairline rounded-sm",
};

const languageModeMap: Record<string, string> = {
  javascript: "javascript",
  python: "python",
  java: "java",
  cpp: "cpp",
};

export default function ProblemSolvePage() {
  const params = useParams();
  const [problem, setProblem] = useState<any>(null);
  const [code, setCode] = useState("");
  const [results, setResults] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [splitPercent, setSplitPercent] = useState(45);
  const [fullscreen, setFullscreen] = useState(false);
  const dragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  const handleMouseDown = useCallback(() => {
    dragging.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }, []);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (!dragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPercent(Math.max(20, Math.min(80, pct)));
    }

    function handleMouseUp() {
      if (dragging.current) {
        dragging.current = false;
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      }
    }

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  function renderDescription(desc: string | undefined | null) {
    if (!desc) return null;
    const parts = desc.split(/\n(?=\*\*(?:Example|Constraints|Input Format|Output Format))/);
    return parts.map((part, i) => {
      if (part.startsWith("**Example")) {
        const lines = part.split("\n");
        const title = lines[0].replace(/\*\*/g, "");
        return (
          <div key={i} className="glass rounded-sm p-3 text-xs space-y-1">
            <p className="font-semibold text-body-strong">{title}</p>
            {lines.slice(1).map((line, j) => {
              if (line.startsWith("- **Input:**") || line.startsWith("- Input:")) {
                return <p key={j}><span className="text-mute">Input:</span> <code className="text-ink">{line.replace(/^- \*{0,2}Input:\*{0,2}\s*/, "")}</code></p>;
              }
              if (line.startsWith("- **Output:**") || line.startsWith("- Output:")) {
                return <p key={j}><span className="text-mute">Output:</span> <code className="text-ink">{line.replace(/^- \*{0,2}Output:\*{0,2}\s*/, "")}</code></p>;
              }
              if (line.startsWith("- **Explanation:")) {
                return <p key={j} className="text-body">{line.replace(/^- \*\*Explanation:\*\*\s*/, "Explanation: ")}</p>;
              }
              return <p key={j} className="text-body">{line}</p>;
            })}
          </div>
        );
      }
      if (part.startsWith("**Input Format")) {
        const lines = part.split("\n");
        const title = lines[0].replace(/\*\*/g, "");
        return (
          <div key={i} className="border border-cyan-500/20 rounded-sm p-3 text-xs space-y-1">
            <p className="font-semibold text-cyan-400">{title}</p>
            {lines.slice(1).filter(Boolean).map((line, j) => (
              <p key={j} className="text-body font-mono">{line.replace(/^- /, "→ ")}</p>
            ))}
          </div>
        );
      }
      if (part.startsWith("**Output Format")) {
        const lines = part.split("\n");
        const title = lines[0].replace(/\*\*/g, "");
        return (
          <div key={i} className="border border-purple-500/20 rounded-sm p-3 text-xs space-y-1">
            <p className="font-semibold text-purple-400">{title}</p>
            {lines.slice(1).filter(Boolean).map((line, j) => (
              <p key={j} className="text-body font-mono">{line.replace(/^- /, "→ ")}</p>
            ))}
          </div>
        );
      }
      if (part.startsWith("**Constraints")) {
        const lines = part.split("\n");
        const title = lines[0].replace(/\*\*/g, "");
        return (
          <div key={i} className="text-xs space-y-0.5">
            <p className="font-semibold text-body-strong mt-3 mb-1">{title}</p>
            {lines.slice(1).map((line, j) => (
              <p key={j} className="text-body font-mono">  {line.replace(/^- /, "• ")}</p>
            ))}
          </div>
        );
      }
      return (
        <div key={i} className="text-sm text-body-strong leading-relaxed space-y-2">
          {part.split("\n").filter(Boolean).map((line, j) => (
            <p key={j}>{line}</p>
          ))}
        </div>
      );
    });
  }

  if (!problem) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 page-enter">
        <div className="h-6 w-6 rounded-full border border-white/20 border-t-white/60 animate-[spin-slow_1s_linear_infinite]" />
      </div>
    );
  }

  const badgeColor = difficultyColors[problem.difficulty] ?? "text-body-strong bg-hairline border-hairline rounded-sm";
  const mode = languageModeMap[problem.language] || "plaintext";

  const editorContent = (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between shrink-0">
        <span className="text-xs font-medium uppercase text-body">{problem.language}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-4 py-1.5 text-sm font-medium bg-ink text-on-primary rounded-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
            style={{ boxShadow: "0 0 20px -5px rgba(6,182,212,0.2)" }}
          >
            {submitting ? "Running..." : "Run"}
          </button>
          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="px-2 py-1.5 text-sm text-body hover:text-ink transition-colors"
            title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            {fullscreen ? "✕" : "⛶"}
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-white/5">
        <MonacoEditor
          height="100%"
          language={mode}
          value={code}
          onChange={(val) => handleChange(val ?? "")}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 16 },
          }}
        />
      </div>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-canvas p-4">
        {editorContent}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="flex gap-0 h-[calc(100vh-7rem)]">
      <div className="flex flex-col gap-4 overflow-y-auto p-1" style={{ width: `${splitPercent}%` }}>
        <div>
          <h1 className="text-3xl font-bold">{problem.title}</h1>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className={`inline-block text-xs font-semibold px-3 py-1 border ${badgeColor}`}>
              {problem.difficulty}
            </span>
            {problem.category && (
              <span className="inline-block text-xs font-semibold px-3 py-1 border rounded-sm text-cyan-400 border-cyan-500/30">
                {problem.category}
              </span>
            )}
          </div>
        </div>
        {renderDescription(problem.description)}
        {results && (
          <div className="space-y-2">
            <h2 className="font-semibold text-base">
              Results:{" "}
              <span className={status === "PASS" ? "text-ink" : "text-body"}>{status}</span>
            </h2>
            {results.map((r: any, i: number) => (
              <div key={i} className={`p-3 rounded-sm border text-sm ${r.pass ? "glass" : "glass"}`}>
                <div className="font-medium mb-1">
                  {r.pass ? "✓" : "✗"} Test Case {i + 1}
                </div>
                <div className="text-xs space-y-1 mt-1">
                  {r.error ? (
                    <div className="text-body">Error: {r.error}</div>
                  ) : (
                    <>
                      <div>
                        <span className="font-medium">Input:</span>{" "}
                        <code className="bg-hairline px-1 rounded-sm">{r.input}</code>
                      </div>
                      <div>
                        <span className="font-medium">Expected:</span>{" "}
                        <code className="bg-hairline px-1 rounded-sm">{r.expected}</code>
                      </div>
                      <div>
                        <span className="font-medium">Actual:</span>{" "}
                        <code className="bg-hairline px-1 rounded-sm">{r.actual}</code>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        className="w-1.5 shrink-0 cursor-col-resize hover:bg-ink/20 active:bg-ink/30 transition-colors rounded-full my-1"
        onMouseDown={handleMouseDown}
      />

      <div className="flex flex-col p-1" style={{ width: `${100 - splitPercent}%` }}>
        {editorContent}
      </div>
    </div>
  );
}
