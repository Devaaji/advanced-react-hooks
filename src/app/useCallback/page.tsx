/* eslint-disable react/display-name */

"use client"
import React, { useState, useCallback } from "react";

// Step 1 – Create a Parent and Child component
const Child = React.memo(({ onClick }: { onClick: () => void }) => {
  console.log("Child rendered");
  return <button onClick={onClick}>Click Child</button>;
});

export default function Parent() {
  const [count, setCount] = useState(0);

  // Step 2 – With useCallback: stable function instance
  const handleClick = useCallback(() => {
    console.log("Clicked!");
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Parent + Child Demo (useCallback)</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <Child onClick={handleClick} />
    </div>
  );
}
