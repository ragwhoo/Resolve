"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import WaterPlane from "@/components/WaterPlane";

interface WaterBackgroundProps {
  backgroundImage?: string;
  opacity?: number;
}

export default function WaterBackground({ backgroundImage, opacity }: WaterBackgroundProps) {
  const startTimeRef = useRef(performance.now());

  return (
    <div className="fixed inset-0 z-[-1]">
      {backgroundImage ? (
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      ) : (
        <div className="absolute inset-0 bg-black" />
      )}

      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], near: 0, far: 2, zoom: 1 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
        onCreated={(state) => {
          state.gl.setClearColor(0x000000, 0);
        }}
      >
        <WaterPlane startTimeRef={startTimeRef} opacity={opacity} />
      </Canvas>
    </div>
  );
}
