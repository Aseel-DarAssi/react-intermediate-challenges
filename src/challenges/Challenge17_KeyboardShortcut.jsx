import { useEffect } from "react";

export default function Challenge17_KeyboardShortcut() {
  useEffect(() => {
    const h = e => e.ctrlKey && e.key === "k" && alert("Open");
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return null;
}
