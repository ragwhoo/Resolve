import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;

  const courseCount = await prisma.course.count();
  const problemCount = await prisma.problem.count();
  const passedCount = await prisma.submission.count({ where: { userId, status: "PASS" } });
  const totalSubmissions = await prisma.submission.count({ where: { userId } });

  const recentVideos = await prisma.videoProgress.findMany({
    where: { userId },
    include: { video: { include: { course: { select: { title: true } } } } },
    orderBy: { updatedAt: "desc" },
    take: 5,
  });

  const recentSubmissions = await prisma.submission.findMany({
    where: { userId },
    include: { problem: { select: { title: true, id: true } } },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <p className="text-sm text-gray-500">Courses</p>
          <p className="text-3xl font-bold">{courseCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <p className="text-sm text-gray-500">Problems</p>
          <p className="text-3xl font-bold">{problemCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <p className="text-sm text-gray-500">Solved</p>
          <p className="text-3xl font-bold">
            {totalSubmissions > 0 ? `${passedCount}/${totalSubmissions}` : "0/0"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="font-semibold mb-4">Recent Videos</h2>
          {recentVideos.length === 0 ? (
            <p className="text-sm text-gray-500">No videos watched yet.</p>
          ) : (
            <div className="space-y-3">
              {recentVideos.map((vp) => (
                <Link
                  key={vp.id}
                  href={`/courses/${vp.video.courseId}/video/${vp.videoId}`}
                  className="block text-sm hover:text-blue-600"
                >
                  <span className="text-gray-500">{vp.video.course.title} →</span>
                  <span className="ml-1">{vp.video.title}</span>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${vp.progress}%` }} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="font-semibold mb-4">Recent Submissions</h2>
          {recentSubmissions.length === 0 ? (
            <p className="text-sm text-gray-500">No submissions yet.</p>
          ) : (
            <div className="space-y-3">
              {recentSubmissions.map((s) => (
                <Link
                  key={s.id}
                  href={`/problems/${s.problem.id}`}
                  className="flex items-center justify-between text-sm hover:text-blue-600"
                >
                  <span>{s.problem.title}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                    s.status === "PASS"
                      ? "text-green-600 bg-green-50"
                      : "text-red-600 bg-red-50"
                  }`}>{s.status}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
