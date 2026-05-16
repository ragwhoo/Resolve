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
        className="text-sm text-ink hover:underline mb-4 inline-block"
      >
        &larr; Back to courses
      </Link>
      {course.title.includes("Blind 75") && (
        <img src="/banner.png" alt={course.title} className="w-full h-48 object-cover rounded-md mb-6" />
      )}
      <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
      <p className="text-body mb-8">
        {course.description ?? "No description"}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {course.videos.length === 0 ? (
          <p className="text-body col-span-full">No videos in this course yet.</p>
        ) : (
          course.videos.map((video, index) => {
            const progress = video.progress[0]?.progress ?? 0;
            const pct = Math.round(progress);
            return (
              <Link
                key={video.id}
                href={`/courses/${course.id}/video/${video.id}`}
                className="block glass-hover glass-glow rounded-md hover:border-ink/30 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden group"
              >
                <div className="bg-gradient-to-br from-white/5 to-transparent h-20 flex items-end p-4">
                  <span className="text-3xl font-bold text-white/10 group-hover:text-white transition-all duration-500">{(index + 1).toString().padStart(2, "0")}</span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-body-strong bg-hairline px-2 py-0.5 rounded-sm shrink-0">
                      #{index + 1}
                    </span>
                    {pct > 0 && (
                      <span className="text-xs font-medium text-body shrink-0">{pct}%</span>
                    )}
                  </div>
                  <h3 className="font-medium text-sm text-ink transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="mt-3 w-full bg-hairline rounded-full h-1.5">
                    <div
                      className="bg-ink h-1.5 rounded-full transition-all duration-500"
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
