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

type Problem = {
  id: string;
  title: string;
  description: string;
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
      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

      <div className="flex gap-4 mb-6 border-b pb-2">
        <button
          onClick={() => setTab("courses")}
          className={`pb-1 ${tab === "courses" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-500"}`}
        >
          Courses
        </button>
        <button
          onClick={() => setTab("problems")}
          className={`pb-1 ${tab === "problems" ? "border-b-2 border-blue-600 font-semibold" : "text-gray-500"}`}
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
        <form onSubmit={addCourse} className="space-y-3 p-4 border rounded-lg">
          <h2 className="font-semibold">Add Course</h2>
          <input
            className="w-full border rounded p-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            className="w-full border rounded p-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Course
          </button>
        </form>

        <form onSubmit={addVideo} className="space-y-3 p-4 border rounded-lg">
          <h2 className="font-semibold">Add Video</h2>
          <select
            className="w-full border rounded p-2"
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
            className="w-full border rounded p-2"
            placeholder="Video title"
            value={videoTitle}
            onChange={(e) => setVideoTitle(e.target.value)}
            required
          />
          <input
            className="w-full border rounded p-2"
            placeholder="YouTube URL"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Video
          </button>
        </form>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Existing Courses</h2>
        {courses.length === 0 ? (
          <p className="text-gray-500">No courses yet.</p>
        ) : (
          <ul className="space-y-3">
            {courses.map((course) => (
              <li key={course.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{course.title}</h3>
                    <p className="text-sm text-gray-600">
                      {course.description ?? "No description"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {course.videos?.length ?? 0} videos
                    </p>
                  </div>
                  <button
                    onClick={() => deleteCourse(course.id)}
                    className="text-red-600 text-sm hover:underline"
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
  const [difficulty, setDifficulty] = useState("EASY");
  const [language, setLanguage] = useState("javascript");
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
        difficulty,
        language,
        boilerplateCode,
        testCases,
      }),
    });
    if (res.ok) {
      setTitle("");
      setDescription("");
      setDifficulty("EASY");
      setLanguage("javascript");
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
      <form onSubmit={addProblem} className="space-y-3 p-4 border rounded-lg max-w-xl">
        <h2 className="font-semibold">Add Problem</h2>
        <input
          className="w-full border rounded p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border rounded p-2"
          placeholder="Description (markdown)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        <div className="flex gap-3">
          <select
            className="border rounded p-2 flex-1"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
          <select
            className="border rounded p-2 flex-1"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>
        </div>
        <textarea
          className="w-full border rounded p-2 font-mono text-sm"
          placeholder="Boilerplate code"
          value={boilerplateCode}
          onChange={(e) => setBoilerplateCode(e.target.value)}
          rows={4}
        />
        <textarea
          className="w-full border rounded p-2 font-mono text-sm"
          placeholder='Test cases JSON (e.g. [{"input": "5", "expected": "25"}])'
          value={testCases}
          onChange={(e) => setTestCases(e.target.value)}
          rows={4}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Problem
        </button>
      </form>

      <div>
        <h2 className="font-semibold mb-3">Existing Problems</h2>
        {problems.length === 0 ? (
          <p className="text-gray-500">No problems yet.</p>
        ) : (
          <ul className="space-y-3">
            {problems.map((problem) => (
              <li key={problem.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{problem.title}</h3>
                    <p className="text-sm text-gray-500">
                      {problem.difficulty} &middot; {problem.language}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {problem.description.slice(0, 100)}
                      {problem.description.length > 100 ? "..." : ""}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteProblem(problem.id)}
                    className="text-red-600 text-sm hover:underline"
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
