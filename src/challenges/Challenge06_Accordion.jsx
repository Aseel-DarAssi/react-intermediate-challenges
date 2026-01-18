import { useState } from "react";

export default function Challenge06_Accordion() {
  const [open, setOpen] = useState(null);

  return [1,2,3].map(id => (
    <div key={id}>
      <h4 onClick={() => setOpen(open === id ? null : id)}>
        Question {id}
      </h4>
      {open === id && <p>Answer</p>}
    </div>
  ));
}
