import { useEffect } from "react";
import { getSocket } from "./socket";

export const useSocket = () => {
  const socket = getSocket();

  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }
  }, [socket]);

  return socket;
};