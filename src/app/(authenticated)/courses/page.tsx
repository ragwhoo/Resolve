import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { videos: true } } },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Courses</h1>
      {courses.length === 0 ? (
        <p className="text-body">No courses yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="block glass-hover glass-glow rounded-md overflow-hidden hover:border-ink/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              {course.title.includes("Blind 75") && (
                <img src="/blind-75.png" alt={course.title} className="w-full h-36 object-cover" />
              )}
              <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="text-body text-sm mb-3 line-clamp-2">
                {course.description ?? "No description"}
              </p>
              <p className="text-xs text-mute">
                {course._count.videos} video{course._count.videos !== 1 ? "s" : ""}
              </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
