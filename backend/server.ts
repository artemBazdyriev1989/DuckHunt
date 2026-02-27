import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] },
});

const base = 20000;
const variance = 10000;

let roundCount = 0;

function scheduleNextLaunch() {
  const delay = base - variance + Math.random() * (variance * 2);
  console.log("delay", delay / 1000);

  setTimeout(() => {
    roundCount++;
    io.emit("launchRound", { round: roundCount });
    console.log(`Round ${roundCount}`);
    scheduleNextLaunch();
  }, delay);
}

io.on("connection", (socket) => {
  console.log("connection");

  socket.on("startEventClick", ({ isStarted }: { isStarted: boolean }) => {
    if (isStarted) {
      roundCount++;
      io.emit("launchRound", { round: roundCount });
      io.emit("startGame", { start: true });

      console.log(`Round ${roundCount}`);
      scheduleNextLaunch();
    }
  });

  socket.on("disconnect", () => console.log("disconnect"));
});

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(`🔥 Сервер на http://localhost:${PORT}`);
});
