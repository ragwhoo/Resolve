import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

function formatDate(d: Date): string {
  return d.toISOString().split("T")[0];
}

function getWeekday(date: Date): number {
  return (date.getDay() + 6) % 7;
}

function buildWeeks(totalDays: number) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const mondayOffset = getWeekday(now);
  const days = totalDays + mondayOffset;
  const dates: Date[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    dates.push(d);
  }
  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < dates.length; i += 7) weeks.push(dates.slice(i, i + 7));
  const last = weeks[weeks.length - 1];
  while (last.length < 7) last.push(null);
  return weeks;
}

function monthBoundaries(weeks: (Date | null)[][]): { label: string; span: number }[] {
  const months: { label: string; span: number }[] = [];
  let seen = new Set<string>();
  for (const week of weeks) {
    if (week.length === 0 || !week[0]) continue;
    const key = week[0].toLocaleDateString("en-US", { month: "short", year: "numeric" });
    const label = week[0].toLocaleDateString("en-US", { month: "short" });
    if (!seen.has(key)) {
      seen.add(key);
      let count = 1;
      const startIdx = weeks.indexOf(week);
      for (let j = startIdx + 1; j < weeks.length; j++) {
        const nextKey = weeks[j][0]?.toLocaleDateString("en-US", { month: "short", year: "numeric" }) ?? "";
        if (nextKey === key) count++; else break;
      }
      months.push({ label, span: count });
    }
  }
  return months;
}

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return null;

  const courseCount = await prisma.course.count();
  const problemCount = await prisma.problem.count();
  const passedCount = await prisma.submission.count({ where: { userId, status: "PASS" } });
  const totalSubmissions = await prisma.submission.count({ where: { userId } });

  const courses = await prisma.course.findMany({
    include: {
      videos: {
        include: {
          progress: { where: { userId }, select: { progress: true } },
        },
      },
    },
  });

  const courseCompletion = courses.map((c) => {
    const total = c.videos.length;
    const completed = c.videos.filter((v) => (v.progress[0]?.progress ?? 0) >= 100).length;
    return { title: c.title, total, completed, pct: total > 0 ? Math.round((completed / total) * 100) : 0 };
  });

  const totalCoursePct = courseCompletion.length > 0
    ? Math.round(courseCompletion.reduce((s, c) => s + c.pct, 0) / courseCompletion.length)
    : 0;

  const totalPracticePct = problemCount > 0 ? Math.round((passedCount / problemCount) * 100) : 0;

  const weeks = buildWeeks(365);
  const months = monthBoundaries(weeks);
  const dates = weeks.flat().filter((d): d is Date => d !== null);

  const submissions = await prisma.submission.findMany({
    where: { userId, createdAt: { gte: dates[0] } },
    select: { createdAt: true },
  });

  const videoActivity = await prisma.videoProgress.findMany({
    where: { userId, updatedAt: { gte: dates[0] } },
    select: { updatedAt: true },
  });

  const activitySet = new Set<string>();
  for (const s of submissions) activitySet.add(formatDate(s.createdAt));
  for (const v of videoActivity) activitySet.add(formatDate(v.updatedAt));

  const dailyCount = new Map<string, number>();
  for (const d of dates) {
    const key = formatDate(d);
    dailyCount.set(key, 0);
  }
  for (const s of submissions) {
    const key = formatDate(s.createdAt);
    dailyCount.set(key, (dailyCount.get(key) ?? 0) + 1);
  }
  for (const v of videoActivity) {
    const key = formatDate(v.updatedAt);
    dailyCount.set(key, (dailyCount.get(key) ?? 0) + 1);
  }

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(today);
  while (activitySet.has(formatDate(checkDate))) {
    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  }

  const lastSubmission = await prisma.submission.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  const lastVideo = await prisma.videoProgress.findFirst({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    select: { updatedAt: true },
  });
  const lastDates = [lastSubmission?.createdAt, lastVideo?.updatedAt].filter(Boolean) as Date[];
  const lastPracticed = lastDates.length > 0
    ? new Date(Math.max(...lastDates.map((d) => d.getTime())))
    : null;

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        {lastPracticed && (
          <p className="text-sm text-body">
            Last practised:{" "}
            <span className="text-body-strong">
              {lastPracticed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Link href="/courses" className="glass-hover glass-glow rounded-md p-5 hover:border-ink/30 transition-all duration-200 group">
          <p className="text-xs text-body group-hover:text-ink transition-colors">COURSES</p>
          <p className="text-3xl font-bold mt-1">{courseCount}</p>
          <div className="mt-2 w-full bg-hairline rounded-full h-1">
            <div className="bg-ink h-1 rounded-full" style={{ width: `${totalCoursePct}%` }} />
          </div>
          <p className="text-xs text-mute mt-1">{totalCoursePct}% avg progress</p>
        </Link>
        <Link href="/problems" className="glass-hover glass-glow rounded-md p-5 hover:border-ink/30 transition-all duration-200 group">
          <p className="text-xs text-body group-hover:text-ink transition-colors">PROBLEMS</p>
          <p className="text-3xl font-bold mt-1">{problemCount}</p>
          <div className="mt-2 w-full bg-hairline rounded-full h-1">
            <div className="bg-ink h-1 rounded-full" style={{ width: `${totalPracticePct}%` }} />
          </div>
          <p className="text-xs text-mute mt-1">{passedCount} solved</p>
        </Link>
        <div className="glass-hover glass-glow rounded-md p-5">
          <p className="text-xs text-body">SOLVED</p>
          <p className="text-3xl font-bold mt-1">
            {totalSubmissions > 0 ? `${passedCount}/${totalSubmissions}` : "0/0"}
          </p>
          <p className="text-xs text-mute mt-1">
            {totalSubmissions > 0 ? `${Math.round((passedCount / totalSubmissions) * 100)}% pass rate` : "No submissions"}
          </p>
        </div>
        <div className="glass-hover glass-glow rounded-md p-5">
          <p className="text-xs text-body">STREAK</p>
          <p className="text-3xl font-bold mt-1">{streak}</p>
          <p className="text-xs text-mute mt-1">{streak === 1 ? "day" : "days"} consecutive</p>
        </div>
      </div>

      <div className="glass glass-glow rounded-md p-5 lg:col-span-3 overflow-x-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-semibold">Activity Calendar</h2>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-mute"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
        </div>
        <hr className="border-hairline mb-3" />
        <div className="flex text-xs text-body mb-[2px]" style={{ paddingLeft: '2rem' }}>
          {months.map((m, i) => (
            <div key={i} style={{ width: `${m.span * 22}px`, flexShrink: 0 }}>{m.label}</div>
          ))}
        </div>
        <div className="flex gap-1">
          <div className="flex flex-col text-xs text-body" style={{ width: '1.75rem', gap: '2px' }}>
            <span style={{ height: 20, lineHeight: '20px' }}>Mon</span>
            <span style={{ height: 20, lineHeight: '20px' }}>Tue</span>
            <span style={{ height: 20, lineHeight: '20px' }}>Wed</span>
            <span style={{ height: 20, lineHeight: '20px' }}>Thu</span>
            <span style={{ height: 20, lineHeight: '20px' }}>Fri</span>
            <span style={{ height: 20, lineHeight: '20px' }}>Sat</span>
            <span style={{ height: 20, lineHeight: '20px' }}>Sun</span>
          </div>
          <div style={{ display: 'grid', gridTemplateRows: 'repeat(7, 20px)', gridAutoFlow: 'column', gap: '2px' }}>
            {weeks.flat().map((d, i) => {
              if (!d) return <div key={i} style={{ width: 20, height: 20 }} />;
              const key = formatDate(d);
              const count = dailyCount.get(key) ?? 0;
              const level = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : 3;
              const isToday = key === formatDate(new Date());
              return (
                <div
                  key={i}
                  title={`${d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}: ${count} activities`}
                  className={`rounded-sm transition-colors duration-200 ${level === 0 ? "bg-hairline" : level === 1 ? "bg-glow-1/20" : level === 2 ? "bg-glow-2/30" : "bg-glow-3/40"} ${isToday ? "ring-1 ring-inset ring-ink" : ""}`}
                  style={{ width: 20, height: 20 }}
                />
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-1 mt-4 text-xs text-mute justify-end">
          <span>Less</span>
          <div className="rounded-sm bg-hairline" style={{ width: 20, height: 20 }} />
          <div className="rounded-sm bg-glow-1/20" style={{ width: 20, height: 20 }} />
          <div className="rounded-sm bg-glow-2/30" style={{ width: 20, height: 20 }} />
          <div className="rounded-sm bg-glow-3/40" style={{ width: 20, height: 20 }} />
          <span>More</span>
        </div>
      </div>

      <div className="glass glass-glow rounded-md p-5">
        <h2 className="text-base font-semibold mb-3">Course Progress</h2>
        {courseCompletion.length === 0 ? (
          <p className="text-sm text-body">No courses enrolled.</p>
        ) : (
          <div className="space-y-3">
            {courseCompletion.map((c, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="truncate">{c.title}</span>
                  <span className="text-body text-xs shrink-0 ml-2">{c.completed}/{c.total}</span>
                </div>
                <div className="w-full bg-hairline rounded-full h-1.5">
                  <div className="bg-ink h-1.5 rounded-full transition-all duration-500" style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass glass-glow rounded-md p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Recent Videos</h2>
            <Link href="/courses" className="text-xs text-body hover:text-ink transition-colors">View all →</Link>
          </div>
          {recentVideos.length === 0 ? (
            <p className="text-sm text-body">No videos watched yet.</p>
          ) : (
            <div className="space-y-2">
              {recentVideos.map((vp) => (
                <Link
                  key={vp.id}
                  href={`/courses/${vp.video.courseId}/video/${vp.videoId}`}
                  className="block text-sm p-2 rounded-sm hover:bg-hairline transition-colors"
                >
                  <span className="text-body text-xs">{vp.video.course.title} →</span>
                  <span className="ml-1 text-body-strong">{vp.video.title}</span>
                  <div className="w-full bg-hairline rounded-full h-1 mt-1.5">
                    <div className="bg-ink h-1 rounded-full" style={{ width: `${Math.round(vp.progress)}%` }} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="glass glass-glow rounded-md p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Recent Submissions</h2>
            <Link href="/problems" className="text-xs text-body hover:text-ink transition-colors">View all →</Link>
          </div>
          {recentSubmissions.length === 0 ? (
            <p className="text-sm text-body">No submissions yet.</p>
          ) : (
            <div className="space-y-1">
              {recentSubmissions.map((s) => (
                <Link
                  key={s.id}
                  href={`/problems/${s.problem.id}`}
                  className="flex items-center justify-between text-sm p-2 rounded-sm hover:bg-hairline transition-colors"
                >
                  <span>{s.problem.title}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-sm ${
                    s.status === "PASS" ? "text-body-strong bg-hairline" : "text-body bg-hairline"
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
