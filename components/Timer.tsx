"use client";

import { useEffect, useState } from "react";

export default function Timer() {
  const [timer, setTimer] = useState<number>(0);
  const [start, setStart] = useState<boolean>(false);

  const handleStart = () => {
    setStart((prvs) => !prvs);
  };

  const handleReset = () => {
    setTimer(0);
    setStart(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (start) {
      interval = setInterval(() => {
        setTimer((prvs) => prvs + 1);
      }, 500);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [start]);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl">Timer : {timer}</h1>
      <div className="flex gap-3">
        <button
          onClick={handleStart}
          className={`px-4 py-4  text-white rounded-lg cursor-pointer 
            ${start ? "bg-red-600" : "bg-green-600"}`}
        >
          {start ? "stop" : "start"}
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-4 bg-yellow-600 text-white rounded-lg cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
