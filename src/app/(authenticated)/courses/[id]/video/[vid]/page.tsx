import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Link from "next/link";
import VideoPlayer from "@/components/VideoPlayer";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string; vid: string }>;
}) {
  const session = await auth();
  const userId = session?.user?.id;
  const { id, vid } = await params;

  const video = await prisma.video.findUnique({
    where: { id: vid },
    include: { course: true },
  });

  if (!video || video.courseId !== id) notFound();

  let initialProgress = 0;
  let initialPosition = 0;

  if (userId) {
    const progress = await prisma.videoProgress.findUnique({
      where: {
        userId_videoId: {
          userId,
          videoId: vid,
        },
      },
    });
    if (progress) {
      initialProgress = progress.progress;
      initialPosition = progress.lastPositionSec;
    }
  }

  return (
    <div>
      <Link
        href={`/courses/${id}`}
        className="text-sm text-blue-600 hover:underline mb-4 inline-block"
      >
        &larr; Back to course
      </Link>

      <h1 className="text-3xl font-bold mb-4">{video.title}</h1>

      <VideoPlayer
        youtubeUrl={video.youtubeUrl}
        videoId={video.id}
        initialProgress={initialProgress}
        initialPosition={initialPosition}
      />
    </div>
  );
}
