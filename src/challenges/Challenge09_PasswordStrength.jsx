import { useState } from "react";

export default function Challenge09_PasswordStrength() {
  const [pwd, setPwd] = useState("");

  const strength =
    pwd.length > 8 ? "Strong" : pwd.length > 4 ? "Medium" : "Weak";

  return (
    <div>
      <input onChange={e => setPwd(e.target.value)} />
      <p>{strength}</p>
    </div>
  );
}
