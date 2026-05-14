import "./App.css";
import Counter from "./components/Counter";
import FunctionalCounter from "./components/FunctionalCounter";
import LoopCounter from "./components/LoopCounter";
import TwoState from "./components/TwoState";
import TwoButton from "./components/TwoButton";
function App() {
  return (
    <>
      <Counter />
      <FunctionalCounter />
      <LoopCounter />
      <TwoState />
      <TwoButton />
    </>
  );
}

export default App;
