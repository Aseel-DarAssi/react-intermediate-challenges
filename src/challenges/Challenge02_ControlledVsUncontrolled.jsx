import { useRef, useState } from "react";

export default function Challenge02_ControlledVsUncontrolled() {
  const [value, setValue] = useState("");
  const ref = useRef();

  return (
    <div>
      <input value={value} onChange={e => setValue(e.target.value)} />
      <input ref={ref} />
      <button onClick={() => alert(ref.current.value)}>Read</button>
    </div>
  );
}
