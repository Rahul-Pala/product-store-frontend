import { useState, useRef } from "react";

function RefDemo() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const increaseState = () => {
    setCount((previousCount) => previousCount + 1);
  };

  const increaseRef = () => {
    countRef.current += 1;
    console.log("Ref value:", countRef.current);
  };

  return (
    <div>
      <h2>useRef Practice</h2>

      <p>State count: {count}</p>

      <button onClick={increaseState}>Increase State</button>

      <button onClick={increaseRef}>Increase Ref</button>
    </div>
  );
}

export default RefDemo;
