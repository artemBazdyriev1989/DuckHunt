import { useEffect, useRef } from "react";

export function useDuckAudio(volume: number) {
  const quackAudioMap = useRef<Map<number, HTMLAudioElement>>(new Map());
  const volumeRef = useRef(volume);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  const playQuack = (duckId: number) => {
    const quack = new Audio("/sounds/quack.mp3");
    quack.loop = true;
    quack.volume = volumeRef.current;
    quack.play().catch(() => {});
    quackAudioMap.current.set(duckId, quack);
  };

  const playShot = () => {
    const shot = new Audio("/sounds/awp.mp3");
    shot.volume = volumeRef.current;
    shot.play().catch(() => {});
  };

  const stopQuack = (duckId: number) => {
    const audio = quackAudioMap.current.get(duckId);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      quackAudioMap.current.delete(duckId);
    }
  };

  const stopAll = () => {
    quackAudioMap.current.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
    quackAudioMap.current.clear();
  };

  useEffect(() => {
    quackAudioMap.current.forEach((audio) => {
      audio.volume = volume;
    });
  }, [volume]);

  useEffect(() => stopAll, []);

  return { playQuack, stopQuack, stopAll, playShot };
}

