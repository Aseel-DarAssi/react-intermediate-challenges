import { useState } from "react";

export default function Challenge10_Toast() {
  const [toasts, setToasts] = useState([]);

  return (
    <button onClick={() => setToasts([...toasts, Date.now()])}>
      Show Toast
    </button>
  );
}
