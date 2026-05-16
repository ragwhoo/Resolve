import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/");

  const user = session.user;

  const [totalSubs, passedSubs, courseCount] = await Promise.all([
    prisma.submission.count({ where: { userId: user.id } }),
    prisma.submission.count({ where: { userId: user.id, status: "PASS" } }),
    prisma.course.count({ where: { creatorId: user.id } }),
  ]);

  const passRate = totalSubs > 0 ? Math.round((passedSubs / totalSubs) * 100) + "%" : "-";

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>

      <div className="glass glass-glow rounded-md p-8 space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-hairline flex items-center justify-center text-2xl font-bold text-ink">
            {(user.name ?? user.email ?? "?").charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xl font-semibold text-ink">{user.name ?? "Unnamed"}</p>
            <p className="text-sm text-body">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="glass rounded-md p-4 text-center">
            <p className="text-2xl font-bold text-ink">{totalSubs}</p>
            <p className="text-xs text-body">Submissions</p>
          </div>
          <div className="glass rounded-md p-4 text-center">
            <p className="text-2xl font-bold text-ink">{passRate}</p>
            <p className="text-xs text-body">Pass Rate</p>
          </div>
          <div className="glass rounded-md p-4 text-center">
            <p className="text-2xl font-bold text-ink">{courseCount}</p>
            <p className="text-xs text-body">Courses</p>
          </div>
        </div>

        <div className="pt-2">
          <p className="text-sm text-body-strong font-medium mb-1">Role</p>
          <p className="text-sm text-ink">{user.role === "ADMIN" ? "Admin" : "User"}</p>
        </div>
      </div>
    </div>
  );
}
