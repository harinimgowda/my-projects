import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }
  function decrease() {
    setCount(count - 1);
  }
  function reset() {
    setCount(0);
  }
  return (
    <div className="counter-container">
      <p className="counter-value">{count}</p>
      <button className="counter-btn" onClick={increase}>Increment</button>
      <button className="counter-btn" onClick={decrease}>Decreement</button>
      <button className="counter-btn" onClick={reset}>Reset</button>
    </div>
  );
}
export default Counter;
