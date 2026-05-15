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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {course.videos.length === 0 ? (
          <p className="text-gray-500 col-span-full">No videos in this course yet.</p>
        ) : (
          course.videos.map((video, index) => {
            const progress = video.progress[0]?.progress ?? 0;
            const pct = Math.round(progress);
            return (
              <Link
                key={video.id}
                href={`/courses/${course.id}/video/${video.id}`}
                className="block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all overflow-hidden group"
              >
                <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-4 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full shrink-0">
                      #{index + 1}
                    </span>
                    {pct > 0 && (
                      <span className="text-xs font-medium text-gray-500 shrink-0">{pct}%</span>
                    )}
                  </div>
                  <h3 className="font-medium text-sm text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="mt-3 w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
