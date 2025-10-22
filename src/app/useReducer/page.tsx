"use client";
import { useReducer } from "react";

// Step 1 – Initial State
const initialState = { count: 0 };

// Step 2 – Create Function reducer
function reducer(state: { count: number }, action: { type: string }) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 }; // add 1
    case "DECREMENT":
      return { count: state.count - 1 }; // subtract 1
    case "RESET":
      return { count: 0 }; // reset to zero
    default:
      return state; // do nothing if action is unknown
  }
}

// Step 3 – Using useReducer in a Component
export default function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Count: {state.count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </div>
  );
}
