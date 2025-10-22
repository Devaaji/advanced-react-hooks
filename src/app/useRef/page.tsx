"use client"
import { useRef } from "react"

export default function RefDemo() {
  // Step 1 – Create a ref
  const countRef = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Step 2 – Update ref without causing re-render
  function handleClick() {
    countRef.current += 1
    alert(`Clicked ${countRef.current} times`)
  }

  // Step 3 – Attach ref to DOM
  return (
    <div style={{ fontFamily: "sans-serif", padding: 16 }}>
      <h3>useRef Demo</h3>
      <input ref={inputRef} placeholder="Type here..." />
      <button onClick={handleClick}>Click Me</button>
    </div>
  )
}
