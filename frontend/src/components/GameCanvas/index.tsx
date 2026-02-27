import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import {
  addDuck,
  updateDuck,
  hitDuck,
  removeDuck,
} from "../../store/slices/duckHuntSlice.ts";
import { useAppSelector } from "../../store/hooks/index.ts";
import { getDucks } from "../../store/selectors/index.ts";
import { useSocket } from "../../hooks/useSocket/index.ts";

import styles from "./index.module.scss";
import StartButton from "./StartButton/index.tsx";
import { drawDuck } from "./utils/drawDuck.ts";
import { isDuckHit } from "./utils/isDuckHit.ts";
import { useDuckAudio } from "./hooks/useDuckAudio.ts";
import Volume from "../Volume/index.tsx";

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dispatch = useDispatch();
  const socket = useSocket();
  const [volume, setVolume] = useState(0.7);
  const { playQuack, stopQuack, stopAll, playShot } = useDuckAudio(volume);

  const ducks = useAppSelector(getDucks);
  const ducksRef = useRef(ducks);
  const [isStarted, setIsStarted] = useState(false);
  const [ducksPerWave, setDucksPerWave] = useState(1);

  const mouseRef = useRef<{ x: number; y: number }>({ x: 400, y: 250 });
  const animationRef = useRef<number | null>(null);
  const duckIdRef = useRef<number>(0);

  const spawnDuck = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const WIDTH = canvas.width;
    const direction = Math.random() > 0.5 ? 1 : -1;
    const crossTimeMs = 3000 + Math.random() * 4000;
    const distance = WIDTH + 160;
    const speedPxPerSec = distance / (crossTimeMs / 1000);
    const vx = direction * speedPxPerSec;

    const startY = 80 + Math.random() * (canvas.height - 220);
    const startX = direction > 0 ? -80 : WIDTH + 80;

    duckIdRef.current += 1;
    const duckId = duckIdRef.current;

    playQuack(duckId);

    dispatch(
      addDuck({
        id: duckId,
        x: startX,
        y: startY,
        vx,
        frame: 0,
        lastFrame: Date.now(),
        isHit: false,
        hitTime: null,
      }),
    );
  };

  useEffect(() => {
    ducksRef.current = ducks;
  }, [ducks]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 800;
    canvas.height = 500;
    canvas.style.cursor = "none";

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTs = performance.now();

    const loop = (ts: number) => {
      const delta = ts - lastTs;
      lastTs = ts;
      const now = Date.now();

      ctx.fillStyle = "#4ECDC4";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#2E8B57";
      ctx.fillRect(0, 340, canvas.width, canvas.height - 340);

      ducksRef.current.forEach((duck) => {
        if (duck.isHit) {
          if (duck.hitTime && now - duck.hitTime > 3000) {
            dispatch(removeDuck(duck.id));
            return;
          }

          drawDuck(ctx, duck);
          return;
        }

        const newX = duck.x + duck.vx * (delta / 1000);

        if (
          (duck.vx > 0 && newX > canvas.width + 80) ||
          (duck.vx < 0 && newX < -80)
        ) {
          stopQuack(duck.id);
          dispatch(removeDuck(duck.id));
          return;
        }

        let newFrame = duck.frame;
        if (now - duck.lastFrame > 160) {
          newFrame = duck.frame === 0 ? 1 : 0;
          dispatch(
            updateDuck({
              id: duck.id,
              updates: { frame: newFrame, lastFrame: now },
            }),
          );
        }

        dispatch(updateDuck({ id: duck.id, updates: { x: newX } }));

        drawDuck(ctx, { ...duck, x: newX, frame: newFrame });
      });

      const { x: mx, y: my } = mouseRef.current;
      ctx.strokeStyle = "#ff0000";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mx - 18, my);
      ctx.lineTo(mx + 18, my);
      ctx.moveTo(mx, my - 18);
      ctx.lineTo(mx, my + 18);
      ctx.stroke();

      animationRef.current = requestAnimationFrame(loop);
    };

    animationRef.current = requestAnimationFrame(loop);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      for (const duck of ducksRef.current) {
        if (duck.isHit) continue;

        if (isDuckHit(duck, cx, cy)) {
          dispatch(
            updateDuck({
              id: duck.id,
              updates: { isHit: true, hitTime: Date.now(), vx: 0 },
            }),
          );

          stopQuack(duck.id);

          playShot();

          dispatch(hitDuck());

          break;
        }
      }
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("click", onClick);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);

      stopAll();
    };
  }, []);

  const onClickStart = () => {
    setIsStarted(true);
    socket.emit("startEventClick", { isStarted: true });
  };

  useEffect(() => {
    if (!isStarted) return;

    if (ducks.length < ducksPerWave) {
      const toSpawn = ducksPerWave - ducks.length;

      for (let i = 0; i < toSpawn; i++) {
        spawnDuck();
      }
    }
  }, [isStarted, ducks.length, ducksPerWave]);

  return (
    <div className={styles.wrapper}>
      <canvas ref={canvasRef} className={styles.wrapper__canvas} />

      <Volume volume={volume} onSetVolume={setVolume} />

      {!isStarted && (
        <StartButton
          onClickStart={onClickStart}
          ducksPerWave={ducksPerWave}
          onChangeDucksPerWave={setDucksPerWave}
        />
      )}
    </div>
  );
}
