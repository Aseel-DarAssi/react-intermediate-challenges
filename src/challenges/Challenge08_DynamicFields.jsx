import { useState } from "react";

export default function Challenge08_DynamicFields() {
  const [skills, setSkills] = useState([{ id: 1, name: "" }]);

  return (
    <div>
      {skills.map(s => (
        <input key={s.id} />
      ))}
    </div>
  );
}
