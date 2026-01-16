"use client";
import { useEffect, useState } from "react";

export default function BgColor() {
  const [bgColor, setBgColor] = useState("bg-white");
  const [count, setCount] = useState(1);
  function getRandomColor() {
    const colors = [
      "bg-green-700",
      "bg-yellow-500",
      "bg-sky-500",
      "bg-black",
      "bg-red-200",
      "bg-orange-300",
      "bg-blue-900",
    ];

    return colors[Math.floor(Math.random() * colors.length)];
  }

  useEffect(() => {
    setBgColor(getRandomColor());
  }, []);

  useEffect(() => {
    setBgColor(getRandomColor());
  }, [count]);

  return (
    <div className={`min-h-screen flex items-center justify-center ${bgColor}`}>
      <button
        className="px-4 py-4 bg-cyan-500"
        onClick={() => setCount((c) => c + 1)}
      >
        click here
      </button>
    </div>
  );
}
