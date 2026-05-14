import { useState } from "react";

function LoopCounter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    for(let i=0; i<5 ;i++){
    setCount((count) => count + 1);
    }
  };
  return (
    <>
    <h2>Counter with loop and functional update</h2>
      <h1>{count}</h1>
      <button onClick={handleClick}>Increment +5</button>
    </>
  );
}
export default LoopCounter;
