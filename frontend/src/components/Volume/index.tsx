import type { ChangeEvent, FC } from "react";
import styles from "./index.module.scss";

interface IVolumeProps {
  volume: number;
  onSetVolume: (value: number) => void;
}

const Volume: FC<IVolumeProps> = ({ onSetVolume, volume }) => {
  const handleSetVolume = (e: ChangeEvent<HTMLInputElement>) => {
    onSetVolume(Number(e.target.value));
  };

  return (
    <div className={styles.controls}>
      <label className={styles.controls__volumeLabel}>
        Volume
        <input
          className={styles.controls__volumeSlider}
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={handleSetVolume}
        />
      </label>
    </div>
  );
};

export default Volume;
