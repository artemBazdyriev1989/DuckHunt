import type { Duck } from "../../../store/types";

export function drawDuck(ctx: CanvasRenderingContext2D, duck: Duck) {
  ctx.save();
  ctx.translate(duck.x, duck.y);

  if (duck.vx < 0) {
    ctx.scale(-1, 1);
  }

  if (duck.isHit) {
    ctx.rotate(0.7);
    ctx.fillStyle = "#B8860B";
    ctx.fillRect(-32, 8, 58, 18);
    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.arc(18, 12, 13, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.ellipse(8, 14, 29, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(27, -3, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FF4500";
    ctx.beginPath();
    ctx.moveTo(37, -6);
    ctx.lineTo(48, -4);
    ctx.lineTo(37, -11);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(30, -6, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(31.5, -6, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#DAA520";
    ctx.lineWidth = 6;
    const wingOffset = duck.frame === 0 ? 7 : 22;
    ctx.beginPath();
    ctx.moveTo(-18, 12);
    ctx.quadraticCurveTo(5, wingOffset, 23, 4);
    ctx.stroke();
  }

  ctx.restore();
}

