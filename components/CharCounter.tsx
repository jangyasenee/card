"use client";

import { useState } from "react";

export default function CharCounter() {
  const [char, setChar] = useState<string>("");

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-5">
      <h1 className="text-4xl font-semibold">Character Counter</h1>

      <textarea
        value={char}
        onChange={(e) => setChar(e.target.value)}
        className={`px-20 py-14  shadow-2xl rounded-2xl border outline-none
          ${
            char.length > 15 ? "border-red-600 text-red-600" : "border-gray-300"
          }
        `}
      />

      <p className={char.length > 15 ? "text-red-600" : "text-gray-700" }>
        Characters: {char.length}
      </p>
    </div>
  );
}
