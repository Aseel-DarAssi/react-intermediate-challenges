import { useEffect, useState } from "react";

export default function Challenge12_ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Toggle</button>;
}
