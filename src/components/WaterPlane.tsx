"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader } from "@/shaders/vertex.glsl";
import { fragmentShader } from "@/shaders/fragment.glsl";

interface WaterPlaneProps {
  startTimeRef: React.MutableRefObject<number>;
  opacity?: number;
}

export default function WaterPlane({ startTimeRef, opacity = 0.85 }: WaterPlaneProps) {
  const ref = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: opacity },
    }),
    [opacity],
  );

  useFrame(() => {
    if (!ref.current) return;
    ref.current.uniforms.uTime.value = (performance.now() - startTimeRef.current) / 1000;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={ref}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
