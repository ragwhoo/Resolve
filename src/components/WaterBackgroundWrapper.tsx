"use client";

import dynamic from "next/dynamic";

const WaterBackground = dynamic(() => import("@/components/WaterBackground"), { ssr: false });

export default function WaterBackgroundWrapper() {
  return <WaterBackground />;
}
