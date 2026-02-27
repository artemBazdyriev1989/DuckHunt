import { useEffect, useRef, useState } from "react";
import { useSocket } from "../../hooks/useSocket";

import styles from "./index.module.scss";

const StartBannner = () => {
  const socket = useSocket();
  const refTimeOut = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [showStartBanner, setShowStartBanner] = useState<boolean>(false);

  useEffect(() => {
    const handleStartGame = ({ start }: { start: boolean }) => {
      if (start) {
        setShowStartBanner(true);
        refTimeOut.current = setTimeout(() => setShowStartBanner(false), 3000);
      }
    };

    socket.on("startGame", handleStartGame);

    return () => {
      socket.off("startGame", handleStartGame);
      if (refTimeOut.current) clearTimeout(refTimeOut.current);
    };
  }, [socket]);

  if (!showStartBanner) return null;

  return <div className={styles.banner}>Game ON!</div>;
};

export default StartBannner;
