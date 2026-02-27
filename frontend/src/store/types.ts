export interface Duck {
    id: number;
    x: number;
    y: number;
    vx: number;
    frame: 0 | 1;
    lastFrame: number;
    isHit: boolean;
    hitTime: number | null;
  }