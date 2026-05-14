import { useState } from "react";

function TwoButton() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((count) => count + 1);
  };
  const handleClick2 = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };
  
  return (
    <>
    <h2>Counter with 2 buttons</h2>
      <h1>{count}</h1>
      <button onClick={handleClick}>Increment +1</button>
      <button onClick={handleClick2}>Increment +2</button>
    </>
  );
}
export default TwoButton;