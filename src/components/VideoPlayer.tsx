"use client";

import { useEffect, useRef, useCallback } from "react";

interface VideoPlayerProps {
  youtubeUrl: string;
  videoId: string;
  initialProgress: number;
  initialPosition: number;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export default function VideoPlayer({
  youtubeUrl,
  videoId,
  initialProgress,
  initialPosition,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastSavedRef = useRef({ progress: initialProgress, position: initialPosition });
  const isSavingRef = useRef(false);

  const saveProgress = useCallback(
    async (progress: number, lastPositionSec: number) => {
      if (isSavingRef.current) return;
      isSavingRef.current = true;
      try {
        await fetch("/api/video-progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ videoId, progress, lastPositionSec }),
        });
        lastSavedRef.current = { progress, position: lastPositionSec };
      } catch {
        // Silently fail
      } finally {
        isSavingRef.current = false;
      }
    },
    [videoId],
  );

  const stopTracking = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTracking = useCallback(() => {
    stopTracking();
    intervalRef.current = setInterval(() => {
      const player = playerRef.current;
      if (!player || typeof player.getCurrentTime !== "function") return;
      try {
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();
        if (duration > 0) {
          const pct = (currentTime / duration) * 100;
          const progress = Math.min(Math.round(pct * 100) / 100, 100);
          lastSavedRef.current = { progress, position: currentTime };
        }
      } catch {
        // Player not ready
      }
    }, 5000);
  }, [stopTracking]);

  const handleStateChange = useCallback(
    (event: any) => {
      const player = playerRef.current;
      if (!player) return;

      const YT = window.YT;
      if (event.data === YT.PlayerState.PLAYING) {
        startTracking();
      } else if (
        event.data === YT.PlayerState.PAUSED ||
        event.data === YT.PlayerState.ENDED
      ) {
        stopTracking();
        try {
          const currentTime = player.getCurrentTime();
          const duration = player.getDuration();
          const pct = duration > 0 ? (currentTime / duration) * 100 : 0;
          const progress = Math.min(Math.round(pct * 100) / 100, 100);
          saveProgress(progress, currentTime);
        } catch {
          // Player not ready
        }
      }
    },
    [startTracking, stopTracking, saveProgress],
  );

  useEffect(() => {
    const ytId = extractYouTubeId(youtubeUrl);
    if (!ytId) return;

    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScript = document.getElementsByTagName("script")[0];
      firstScript?.parentNode?.insertBefore(tag, firstScript);
    }

    const onReady = () => {
      window.onYouTubeIframeAPIReady = () => {
        if (containerRef.current) {
          playerRef.current = new window.YT.Player(containerRef.current, {
            videoId: ytId,
            playerVars: {
              autoplay: 0,
              start: Math.floor(initialPosition),
            },
            events: {
              onStateChange: handleStateChange,
            },
          });
        }
      };
      if (window.YT?.Player) {
        window.onYouTubeIframeAPIReady();
      }
    };

    if (window.YT?.Player) {
      onReady();
    } else {
      window.onYouTubeIframeAPIReady = () => {
        if (containerRef.current) {
          playerRef.current = new window.YT.Player(containerRef.current, {
            videoId: ytId,
            playerVars: {
              autoplay: 0,
              start: Math.floor(initialPosition),
            },
            events: {
              onStateChange: handleStateChange,
            },
          });
        }
      };
    }

    return () => {
      stopTracking();
      const current = lastSavedRef.current;
      saveProgress(current.progress, current.position);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [youtubeUrl, initialPosition, handleStateChange, saveProgress, stopTracking]);

  return (
    <div className="aspect-video bg-black rounded-lg overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
