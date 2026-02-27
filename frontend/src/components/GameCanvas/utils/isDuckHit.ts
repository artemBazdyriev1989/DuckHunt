import type { Duck } from "../../../store/types";

export function isDuckHit(duck: Duck, cx: number, cy: number) {
  const dx = cx - duck.x;
  const dy = cy - duck.y;
  return Math.abs(dx) < 38 && Math.abs(dy) < 28;
}

