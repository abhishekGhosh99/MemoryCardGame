import GameBoard from "./components/GameBoard";
import "./app.css";
import { useState, useEffect } from "react";
import Reset from "./components/Reset";
import WinMsg from "./components/WinMsg";
import Timer from "./components/Timer";
import MoveCounter from "./components/MoveCounter";

const App = () => {
  const [gridSize, setGridSize] = useState(4);
  const [resetKey, setResetKey] = useState(0);
  const [moveCount, setMoveCount] = useState(0);
  const [won, setWon] = useState(false);
  const [time, setTime] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setMoveCount(0);
    setWon(false);
    setTime(0);
    setIsTimerActive(false);
  };

  useEffect(() => {
    setTime(0);
    setIsTimerActive(false);
  }, [resetKey, gridSize]);

  useEffect(() => {
    if (!isTimerActive || won) return;

    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerActive, won]);

  return (
    <div className="flex flex-col justify-center items-center py-2 gap-8 w-full">
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative flex flex-col justify-center items-center py-2 gap-8 ">
        <h1 className="flex justify-center items-center text-3xl font-bold text-gray-200 mx-8">
          Memory Game
        </h1>
        <div className="width-[100%] flex justify-between items-center px-0 gap-[180px]">
          <Timer time={time} />
          <MoveCounter count={moveCount} />
        </div>
        <GameBoard
          gridSize={gridSize}
          resetKey={resetKey}
          setMoveCount={setMoveCount}
          setWon={setWon}
          won={won}
          startTimer={() => setIsTimerActive(true)}
        />
        <WinMsg won={won} moveCount={moveCount} />
        <Reset onReset={handleReset} />
      </div>
    </div>
  );
};

export default App;
