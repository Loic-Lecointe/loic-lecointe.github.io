// Drawings shared by the hero and the project demos.

export function CameraPreview() {
  return (
    <svg viewBox="0 0 200 64" aria-hidden="true" className="w-full">
      <rect width="200" height="64" rx="4" fill="#16233f" />
      <path d="M0 50h200" stroke="#586377" strokeWidth="6" />
      <g className="belt-parts" fill="#9aa5b8">
        {[-14, 24, 62, 100, 138, 176].map((x) => (
          <circle key={x} cx={x} cy="40" r="8" />
        ))}
      </g>
      <path
        d="M84 26v-6h6m20 0h6v6m0 24v6h-6m-20 0h-6v-6"
        fill="none"
        stroke="#f5b02e"
        strokeWidth="2"
      />
      <circle className="belt-checked" cx="100" cy="40" r="8" fill="#ffffff" />
    </svg>
  );
}

export function CommunicationPreview() {
  return (
    <svg viewBox="0 0 200 40" aria-hidden="true" className="w-full">
      <path d="M34 20h132" stroke="#c3cad4" strokeWidth="2" />
      <circle className="message" cx="100" cy="20" r="6" fill="#f5b02e" />
      <circle cx="26" cy="20" r="9" fill="currentColor" />
      <circle cx="174" cy="20" r="9" fill="currentColor" />
    </svg>
  );
}

export function CustomPreview() {
  return (
    <svg viewBox="0 0 200 40" aria-hidden="true" className="w-full">
      <rect
        x="1"
        y="1"
        width="198"
        height="38"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeDasharray="5 4"
      />
      <path d="M100 13v14m-7-7h14" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
