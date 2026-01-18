import { useState } from "react";

export default function Challenge18_OptimisticUI() {
  const [name, setName] = useState("User");
  return <input value={name} onChange={e => setName(e.target.value)} />;
}
