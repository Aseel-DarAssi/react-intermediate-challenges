import { useState } from "react";

export default function Challenge07_MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});

  return (
    <div>
      <p>Step {step}</p>
      <button onClick={() => setStep(step + 1)}>Next</button>
    </div>
  );
}
