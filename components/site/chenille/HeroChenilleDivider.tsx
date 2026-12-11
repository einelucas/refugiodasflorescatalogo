"use client";

import { useRef } from "react";
import { useCanvasAnimation, type CanvasFrame } from "@/hooks/site/useCanvasAnimation";
import { drawThread, prepareThread } from "@/lib/chenille/engine";
import { bezier, resample } from "@/lib/chenille/paths";
import type { Point } from "@/lib/chenille/types";
import { ChenilleCanvas } from "./ChenilleCanvas";
import { storefrontThreadStyle } from "./threadStyle";

function setup() {
  const curves: [Point, Point, Point, Point][] = [
    [{ x: 10, y: 25 }, { x: 65, y: 25 }, { x: 105, y: 11 }, { x: 148, y: 22 }],
    [{ x: 148, y: 22 }, { x: 187, y: 43 }, { x: 196, y: 2 }, { x: 173, y: 9 }],
    [{ x: 173, y: 9 }, { x: 147, y: 16 }, { x: 184, y: 41 }, { x: 222, y: 25 }],
    [{ x: 222, y: 25 }, { x: 266, y: 9 }, { x: 297, y: 25 }, { x: 330, y: 25 }],
  ];
  const points = resample(curves.flatMap((curve, index) => {
    const segment = bezier(...curve, 48);
    return index ? segment.slice(1) : segment;
  }), 1.25);
  const thread = prepareThread({ points, ...storefrontThreadStyle, thickness: storefrontThreadStyle.thickness * 0.72, seed: 18 });

  return {
    draw({ ctx, width, height }: CanvasFrame) {
      const scale = Math.min(width / 340, height / 44);
      ctx.save();
      ctx.translate((width - 340 * scale) / 2, (height - 44 * scale) / 2);
      ctx.scale(scale, scale);
      drawThread(ctx, thread);
      ctx.restore();
      return false;
    },
  };
}

export function HeroChenilleDivider() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useCanvasAnimation(canvas, setup);
  return (
    <div className="hero-chenille-divider" aria-hidden="true">
      <ChenilleCanvas canvasRef={canvas} className="hero-chenille-thread" />
    </div>
  );
}
