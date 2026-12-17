const messages = [
  "Initializing Hacking",
  "Reading your Files",
  "Password files Detected",
  "Sending all passwords and personal files to server",
  "Cleaning up",
];

const styles = document.createElement("style");
styles.textContent = `
  body {
    margin: 0;
    padding: 24px;
    background: #003b00;
    color: #e0ffe0;
    font: 1rem/1.6 monospace;
  }

  #terminal p {
    margin: 0 0 0.5rem;
    overflow-wrap: anywhere;
  }

  .terminal-dots {
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    50% { opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .terminal-dots { animation: none; }
  }
`;