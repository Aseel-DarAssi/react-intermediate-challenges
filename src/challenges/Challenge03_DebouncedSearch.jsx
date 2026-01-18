import { useEffect, useState } from "react";

export default function Challenge03_DebouncedSearch() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setQuery(text), 400);
    return () => clearTimeout(id);
  }, [text]);

  return (
    <div>
      <input onChange={e => setText(e.target.value)} />
      <p>{query}</p>
    </div>
  );
}
