import { useEffect } from "react";
import {
  GameCanvas,
  Heading,
  Wrapper,
  StartBanner,
  Footer,
} from "./components";
import { launchRound } from "./store/slices/duckHuntSlice.ts";
import { useAppDispatch } from "./store/hooks/index.ts";
import { useSocket } from "./hooks/useSocket/index.ts";

function App() {
  const dispatch = useAppDispatch();
  const socket = useSocket();

  useEffect(() => {
    const handleLaunchRound = ({ round }: { round: number }) => {
      dispatch(launchRound(round));
    };

    socket.on("launchRound", handleLaunchRound);

    return () => {
      socket.off("launchRound", handleLaunchRound);
    };
  }, [dispatch, socket]);

  return (
    <Wrapper>
      <StartBanner />
      <Heading />
      <GameCanvas />
      <Footer />
    </Wrapper>
  );
}

export default App;
