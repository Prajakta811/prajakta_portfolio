"use client";

import { useState } from "react";
import { codeSamples } from "../data/backend";

export default function CodeSamples() {
  const [active, setActive] = useState(0);
  const sample = codeSamples[active];

  return (
    <div className="code">
      <div className="code-tabs" role="tablist" aria-label="Code samples">
        {codeSamples.map((item, i) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="code-window" role="tabpanel">
        <div className="code-file">
          <span aria-hidden="true">●●●</span> {sample.file}
        </div>
        <pre>
          <code>{sample.code}</code>
          <span className="cursor" aria-hidden="true" />
        </pre>
      </div>

      <p className="code-note">{sample.note}</p>
    </div>
  );
}
