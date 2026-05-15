import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const userId = session?.user?.id;
  const { id } = await params;

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      videos: {
        orderBy: { order: "asc" },
        include: {
          progress: {
            where: { userId },
            select: { progress: true },
          },
        },
      },
    },
  });

  if (!course) notFound();

  return (
    <div>
      <Link
        href="/courses"
        className="text-sm text-blue-600 hover:underline mb-4 inline-block"
      >
        &larr; Back to courses
      </Link>
      <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
      <p className="text-gray-600 mb-8">
        {course.description ?? "No description"}
      </p>

      <h2 className="text-xl font-semibold mb-4">Videos</h2>
      {course.videos.length === 0 ? (
        <p className="text-gray-500">No videos in this course yet.</p>
      ) : (
        <ul className="space-y-3">
          {course.videos.map((video, index) => {
            const progress = video.progress[0]?.progress ?? 0;
            const pct = Math.round(progress * 100);
            return (
              <li key={video.id}>
                <Link
                  href={`/courses/${course.id}/video/${video.id}`}
                  className="block p-4 border rounded-lg hover:shadow transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">
                      {index + 1}. {video.title}
                    </span>
                    <span className="text-sm text-gray-500">{pct}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
