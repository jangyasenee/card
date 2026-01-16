"use client"

import { useState } from "react"

export default function Password(){
    const [show , setShow] = useState <boolean>(false)
    return(
        <div className="min-h-screen flex flex-col justify-center items-center gap-3 ">
            <input type={show ? "text" : "password"} placeholder="Enter Password Here" className="px-4 py-2 bg-amber-50 shadow-2xl rounded-2xl border-2" />
            <button type="button" className="px-4 py-3 bg-blue-500 rounded-lg cursor-pointer text-lg" onClick={()=>setShow(!show)} >
                {
                    show ? "Hide password" : "Show password"
                }
            </button>
        </div>
    )
}