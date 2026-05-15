import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth } from "@/lib/auth-utils";

export async function PUT(req: Request) {
  const user = await getSessionUser();
  const authError = requireAuth(user);
  if (authError) return authError;

  const { videoId, progress, lastPositionSec } = await req.json();

  if (!videoId || progress === undefined || lastPositionSec === undefined) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const record = await prisma.videoProgress.upsert({
    where: {
      userId_videoId: {
        userId: user!.id,
        videoId,
      },
    },
    update: {
      progress,
      lastPositionSec,
    },
    create: {
      userId: user!.id,
      videoId,
      progress,
      lastPositionSec,
    },
  });

  return NextResponse.json(record);
}
