import { useAppSelector } from "../../store/hooks";
import { getRoundsAndHits } from "../../store/selectors";

import styles from "./index.module.scss";

const Heading = () => {
  const { rounds, hits } = useAppSelector(getRoundsAndHits);

  return (
    <>
      <h1>🦆 Duck Hunt</h1>
      <div className={styles.container}>
        Hits / Rounds:{" "}
        <strong>
          {hits} / {rounds}
        </strong>
      </div>
    </>
  );
};

export default Heading;
