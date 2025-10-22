"use client"
import { useLayoutEffect, useRef, useState } from "react"

export default function ExampleWithLayout() {
  // Step 1 – Prepare an element to measure
  const boxRef = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(0)

  // Step 2 – Use useLayoutEffect
  useLayoutEffect(() => {
    if (boxRef.current) {
      setWidth(boxRef.current.getBoundingClientRect().width)
    }
  }, [])

  // Step 3 – Render the result
  return (
    <div>
      <div
        ref={boxRef}
        style={{ width: "200px", height: "100px", background: "skyblue" }}
      >
        Box
      </div>
      <p>Width: {width}px</p>
    </div>
  )
}
