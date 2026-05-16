"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

interface Problem {
  id: string;
  title: string;
  difficulty: string;
  language: string;
  category: string | null;
}

const catColors: Record<string, string> = {
  "Arrays & Hashing": "border-cyan-500/30 text-cyan-400",
  "Two Pointers": "border-blue-500/30 text-blue-400",
  "Sliding Window": "border-sky-500/30 text-sky-400",
  Stack: "border-indigo-500/30 text-indigo-400",
  "Binary Search": "border-violet-500/30 text-violet-400",
  "Linked List": "border-purple-500/30 text-purple-400",
  Trees: "border-emerald-500/30 text-emerald-400",
  Tries: "border-green-500/30 text-green-400",
  "Heap / Priority Queue": "border-teal-500/30 text-teal-400",
  Backtracking: "border-orange-500/30 text-orange-400",
  Graphs: "border-pink-500/30 text-pink-400",
  Intervals: "border-rose-500/30 text-rose-400",
  Greedy: "border-amber-500/30 text-amber-400",
  "Dynamic Programming": "border-yellow-500/30 text-yellow-400",
  Matrix: "border-lime-500/30 text-lime-400",
  "Bit Manipulation": "border-red-500/30 text-red-400",
  Strings: "border-fuchsia-500/30 text-fuchsia-400",
};

const diffColors: Record<string, string> = {
  EASY: "text-emerald-400",
  MEDIUM: "text-amber-400",
  HARD: "text-red-400",
};

const allCategories = Object.keys(catColors);

export function ProblemList({ problems, categories }: { problems: Problem[]; categories: string[] }) {
  const [filter, setFilter] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = problems;
    if (filter) list = list.filter((p) => p.category === filter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }
    return list;
  }, [problems, filter, search]);

  const grouped = useMemo(() => {
    const map: Record<string, Problem[]> = {};
    for (const p of filtered) {
      const cat = p.category ?? "Uncategorized";
      if (!map[cat]) map[cat] = [];
      map[cat].push(p);
    }
    return map;
  }, [filtered]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-ink">Coding Problems</h1>

      <div className="mb-4 flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="glass-input px-3 py-1.5 text-sm w-64"
        />
        <button
          onClick={() => setFilter(null)}
          className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
            filter === null
              ? "bg-white/10 border-white/20 text-ink"
              : "border-white/5 text-mute hover:border-white/10"
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const c = catColors[cat] ?? "border-white/10 text-mute";
          return (
            <button
              key={cat}
              onClick={() => setFilter(filter === cat ? null : cat)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all ${c} ${
                filter === cat ? "bg-white/10" : "bg-transparent hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([cat, probs]) => (
          <div key={cat}>
            <h2 className="text-base font-semibold text-mute uppercase tracking-wider mb-2 px-1">{cat}</h2>
            <div className="glass glass-glow rounded-md overflow-hidden">
              {probs.map((problem, idx) => (
                <Link
                  key={problem.id}
                  href={`/problems/${problem.id}`}
                  className={`flex items-center justify-between p-4 hover:bg-white/5 hover:border-l-2 hover:border-l-ink transition-all duration-150 ${
                    idx < probs.length - 1 ? "border-b border-white/5" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-ink font-medium truncate">{problem.title}</span>
                    <span className="shrink-0 px-2 py-0.5 text-[10px] rounded-full border border-white/10 text-mute">
                      {problem.language}
                    </span>
                    {problem.category && (
                      <span
                        className={`shrink-0 px-2 py-0.5 text-[10px] rounded-full border ${
                          catColors[problem.category] ?? "border-white/10 text-mute"
                        }`}
                      >
                        {problem.category}
                      </span>
                    )}
                  </div>
                  <span className={`shrink-0 text-xs font-medium ${diffColors[problem.difficulty] ?? "text-body"}`}>
                    {problem.difficulty}
                  </span>
                </Link>
              ))}
              {probs.length === 0 && (
                <p className="p-6 text-body text-center">No problems match this filter.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
