import { useState } from "react";

export default function Challenge20_useToggle() {
  const [on, setOn] = useState(false);
  return <button onClick={() => setOn(!on)}>{String(on)}</button>;
}
