import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };
  return (
    <>
    <h2>Counter with 3 setter with functional update</h2>
      <h1>{count}</h1>
      <button onClick={handleClick}>Increment +3</button>
    </>
  );
}
export default Counter;
