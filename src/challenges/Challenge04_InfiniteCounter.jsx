import { useState } from "react";

export default function Challenge04_InfiniteCounter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div>
      <input
        type="number"
        value={step}
        onChange={e => setStep(Number(e.target.value) || 1)}
      />
      <button onClick={() => setCount(count + step)}>+</button>
      <p>{count}</p>
    </div>
  );
}
