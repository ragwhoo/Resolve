"use client";

import { useState, useEffect, useCallback } from "react";

type Course = {
  id: string;
  title: string;
  description: string | null;
  videos: Video[];
};

type Video = {
  id: string;
  title: string;
  youtubeUrl: string;
  order: number;
};

const CATEGORIES = [
  "Arrays & Hashing", "Two Pointers", "Sliding Window", "Stack",
  "Binary Search", "Linked List", "Trees", "Tries",
  "Heap / Priority Queue", "Backtracking", "Graphs", "Intervals",
  "Greedy", "Dynamic Programming", "Matrix", "Bit Manipulation", "Strings",
];

type Problem = {
  id: string;
  title: string;
  description: string;
  category: string | null;
  difficulty: string;
  language: string;
  boilerplateCode: string;
  testCases: string;
};

export default function AdminPage() {
  const [tab, setTab] = useState<"courses" | "problems">("courses");
  const [courses, setCourses] = useState<Course[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);

  const fetchCourses = useCallback(async () => {
    const res = await fetch("/api/courses");
    if (res.ok) setCourses(await res.json());
  }, []);

  const fetchProblems = useCallback(async () => {
    const res = await fetch("/api/problems");
    if (res.ok) setProblems(await res.json());
  }, []);

  useEffect(() => {
    fetchCourses();
    fetchProblems();
  }, [fetchCourses, fetchProblems]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="flex gap-4 mb-6 border-b border-hairline pb-2">
        <button
          onClick={() => setTab("courses")}
          className={`pb-1 ${tab === "courses" ? "border-b-2 border-ink font-semibold" : "text-body"}`}
        >
          Courses
        </button>
        <button
          onClick={() => setTab("problems")}
          className={`pb-1 ${tab === "problems" ? "border-b-2 border-ink font-semibold" : "text-body"}`}
        >
          Problems
        </button>
      </div>

      {tab === "courses" ? (
        <CoursesTab courses={courses} onRefresh={fetchCourses} />
      ) : (
        <ProblemsTab problems={problems} onRefresh={fetchProblems} />
      )}
    </div>
  );
}

function CoursesTab({
  courses,
  onRefresh,
}: {
  courses: Course[];
  onRefresh: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoCourseId, setVideoCourseId] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");

  const addCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    if (res.ok) {
      setTitle("");
      setDescription("");
      onRefresh();
    }
  };

  const addVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/courses/${videoCourseId}/videos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: videoTitle, youtubeUrl }),
    });
    if (res.ok) {
      setVideoTitle("");
      setYoutubeUrl("");
      setVideoCourseId("");
      onRefresh();
    }
  };

  const deleteCourse = async (id: string) => {
    if (!confirm("Delete this course?")) return;
    const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
    if (res.ok) onRefresh();
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={addCourse} className="space-y-3 p-4 glass glass-glow rounded-md">
          <h2 className="font-semibold">Add Course</h2>
          <input
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type="submit"
            className="bg-ink text-on-primary px-4 py-2 rounded-sm hover:opacity-90"
          >
            Add Course
          </button>
        </form>

        <form onSubmit={addVideo} className="space-y-3 p-4 glass glass-glow rounded-md">
          <h2 className="font-semibold">Add Video</h2>
          <select
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink"
            value={videoCourseId}
            onChange={(e) => setVideoCourseId(e.target.value)}
            required
          >
            <option value="">Select course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          <input
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute"
            placeholder="Video title"
            value={videoTitle}
            onChange={(e) => setVideoTitle(e.target.value)}
            required
          />
          <input
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute"
            placeholder="YouTube URL"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-ink text-on-primary px-4 py-2 rounded-sm hover:opacity-90"
          >
            Add Video
          </button>
        </form>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Existing Courses</h2>
        {courses.length === 0 ? (
          <p className="text-body">No courses yet.</p>
        ) : (
          <ul className="space-y-3">
            {courses.map((course) => (
              <li key={course.id} className="glass-hover glass-glow rounded-md p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{course.title}</h3>
                    <p className="text-sm text-body">
                      {course.description ?? "No description"}
                    </p>
                    <p className="text-xs text-mute mt-1">
                      {course.videos?.length ?? 0} videos
                    </p>
                  </div>
                  <button
                    onClick={() => deleteCourse(course.id)}
                    className="text-body text-sm hover:text-ink"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function ProblemsTab({
  problems,
  onRefresh,
}: {
  problems: Problem[];
  onRefresh: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("EASY");
  const [language, setLanguage] = useState("java");
  const [boilerplateCode, setBoilerplateCode] = useState("");
  const [testCases, setTestCases] = useState("[]");

  const addProblem = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/problems", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        category: category || null,
        difficulty,
        language,
        boilerplateCode,
        testCases,
      }),
    });
    if (res.ok) {
      setTitle("");
      setDescription("");
      setCategory("");
      setDifficulty("EASY");
      setLanguage("java");
      setBoilerplateCode("");
      setTestCases("[]");
      onRefresh();
    }
  };

  const deleteProblem = async (id: string) => {
    if (!confirm("Delete this problem?")) return;
    const res = await fetch(`/api/problems/${id}`, { method: "DELETE" });
    if (res.ok) onRefresh();
  };

  return (
    <div className="space-y-8">
      <form onSubmit={addProblem} className="space-y-3 p-4 glass glass-glow rounded-md max-w-xl">
        <h2 className="font-semibold">Add Problem</h2>
        <input
          className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
          <textarea
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute"
            placeholder="Description (markdown)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        <select
          className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">No category</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="flex gap-3">
          <select
            className="border border-hairline rounded-sm p-2 flex-1 bg-white/5 backdrop-blur-md text-ink"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
          <select
            className="border border-hairline rounded-sm p-2 flex-1 bg-white/5 backdrop-blur-md text-ink"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="java">Java</option>
          </select>
        </div>
          <textarea
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute font-mono text-sm"
            placeholder="Boilerplate code"
          value={boilerplateCode}
          onChange={(e) => setBoilerplateCode(e.target.value)}
          rows={4}
        />
          <textarea
            className="w-full border border-hairline rounded-sm p-2 bg-white/5 backdrop-blur-md text-ink placeholder:text-mute font-mono text-sm"
            placeholder='Test cases JSON (e.g. [{"input": "5", "expected": "25"}])'
          value={testCases}
          onChange={(e) => setTestCases(e.target.value)}
          rows={4}
        />
        <button
          type="submit"
          className="bg-ink text-on-primary px-4 py-2 rounded-sm hover:opacity-90"
        >
          Add Problem
        </button>
      </form>

      <div>
        <h2 className="font-semibold mb-3">Existing Problems</h2>
        {problems.length === 0 ? (
          <p className="text-body">No problems yet.</p>
        ) : (
          <ul className="space-y-3">
            {problems.map((problem) => (
              <li key={problem.id} className="glass-hover glass-glow rounded-md p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{problem.title}</h3>
                    <p className="text-sm text-body">
                      {problem.difficulty} &middot; {problem.language}
                      {problem.category ? <> &middot; {problem.category}</> : null}
                    </p>
                    <p className="text-xs text-mute mt-1">
                      {problem.description.slice(0, 100)}
                      {problem.description.length > 100 ? "..." : ""}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteProblem(problem.id)}
                    className="text-body text-sm hover:text-ink"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
