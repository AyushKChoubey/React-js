import { useState } from "react";

function TwoState() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Ayush");

  const handleClick = () => {
    setCount((count) => count + 1);
    setName(name + " "+ count);
  };
  return (
    <>
    <h2> Two state counter </h2>
      <h1>{count}</h1>
      <h1>{name}</h1>
      <button onClick={handleClick}>Change Name and Increment</button>
    </>
  );
}
export default TwoState;
