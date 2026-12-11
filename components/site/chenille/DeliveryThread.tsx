"use client";

import { useRef } from "react";
import { useCanvasAnimation } from "@/hooks/site/useCanvasAnimation";
import { drawThread, prepareThread } from "@/lib/chenille/engine";
import { bezier, resample } from "@/lib/chenille/paths";
import type { Point } from "@/lib/chenille/types";
import { ChenilleCanvas } from "./ChenilleCanvas";
import { storefrontThreadStyle } from "./threadStyle";

function setup() {
  const curves: [Point, Point, Point, Point][] = [
    [{x: 42, y: 62}, {x: 88, y: 12}, {x: 143, y: 39}, {x: 134, y: 104}],
    [{x: 134, y: 104}, {x: 124, y: 165}, {x: 233, y: 119}, {x: 209, y: 85}],
    [{x: 209, y: 85}, {x: 169, y: 36}, {x: 148, y: 139}, {x: 201, y: 158}],
    [{x: 201, y: 158}, {x: 241, y: 171}, {x: 242, y: 245}, {x: 298, y: 238}],
  ];
  const points = resample(curves.flatMap((curve, index) => {
    const segment = bezier(...curve, 48);
    return index ? segment.slice(1) : segment;
  }), 1.25);
  const thread = prepareThread({ points, ...storefrontThreadStyle, seed: 9 });
  return {
    draw({ ctx, width, height }: import("@/hooks/site/useCanvasAnimation").CanvasFrame) {
      const scale = Math.min(width / 340, height / 290);
      ctx.save();
      ctx.translate((width - 340 * scale) / 2, (height - 290 * scale) / 2);
      ctx.scale(scale, scale);
      drawThread(ctx, thread);
      ctx.restore();
      return false;
    },
  };
}

export function DeliveryThread() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useCanvasAnimation(canvas, setup);
  return <ChenilleCanvas canvasRef={canvas} className="delivery-thread" />;
}
