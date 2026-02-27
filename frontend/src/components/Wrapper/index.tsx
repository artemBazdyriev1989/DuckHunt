import { type FC, type PropsWithChildren } from "react";

import styles from "./index.module.scss";

const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  return <div className={styles.wrapper}>{children}</div>;
};

export default Wrapper;
