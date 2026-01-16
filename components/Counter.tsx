"use client"
import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState<number>(0)
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-5">
            <p className="text-3xl font-bold ">Count: {count}</p>
            <div className="flex gap-5">
                <button className="px-4 py-4 bg-blue-300" onClick={() => setCount(count + 1)}>Increment</button>
                <button className="px-4 py-4 bg-red-500" onClick={() => setCount(count =>Math.max(count - 1 , 0 ))}>Decrement</button>
                <button className="px-4 py-4 bg-orange-300" onClick={() => (setCount(0))} >Reset</button>
            </div>
        </div>
    )
}