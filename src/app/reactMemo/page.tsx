"use client";
import React, { useState } from "react";


// Step 2: Child component wrapped with React.memo
type ChildProps = { name: string };

const Child = React.memo(function Child({ name }: ChildProps) {
  console.log("Child rendered");
  return <div>Hello, {name}</div>;
});

Child.displayName = "Child";

export default function Parent() {

  // Step 1: State to trigger re-render
  const [count, setCount] = useState(0);
  //Purpose: demonstrate parent re-render while child does not re-render

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Parent + Child Demo (React.memo)</h2>
      
      {/* Display count */}
      <p>Count: {count}</p>
      
      {/* Button to increase count */}
      <button onClick={() => setCount(count + 1)}>Increase</button>
      
       {/* Child component with a fixed prop */}
      <Child name="Edward" />
      {/* Purpose: Child does not re-render because prop 'name' 
      remains the same */}
      
    </div>
  );
}
