import type { ChangeEvent, FC } from "react";

import styles from "./index.module.scss";

interface IProps {
  onClickStart: () => void;
  ducksPerWave: number;
  onChangeDucksPerWave: (value: number) => void;
}

const StartButton: FC<IProps> = ({
  onClickStart,
  ducksPerWave,
  onChangeDucksPerWave,
}) => {
  const handleOnChangeDucksPerWave = (e: ChangeEvent<HTMLSelectElement>) => {
    onChangeDucksPerWave(Number(e.target.value));
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.wrapper__panel}>
        <label className={styles.wrapper__label}>
          Complexity:
          <select
            className={styles.wrapper__select}
            value={ducksPerWave}
            onChange={handleOnChangeDucksPerWave}
          >
            <option value={1}>Easy (1 duck)</option>
            <option value={2}>Medium (2 ducks)</option>
            <option value={3}>Difficult (3 ducks)</option>
          </select>
        </label>

        <div onClick={onClickStart} className={styles.wrapper__btn}>
          Click to start!
        </div>
      </div>
    </div>
  );
};

export default StartButton;
