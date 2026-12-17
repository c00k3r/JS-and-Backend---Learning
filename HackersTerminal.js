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
document.head.append(styles);

const terminal = document.createElement("section");
terminal.id = "terminal";
terminal.setAttribute("role", "log");
terminal.setAttribute("aria-label", "Hacking simulator");
document.body.append(terminal);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runSimulation() {
  for (const message of messages) {
    const line = document.createElement("p");
    line.textContent = message;

    const dots = document.createElement("span");
    dots.className = "terminal-dots";
    dots.textContent = "...";
    dots.setAttribute("aria-hidden", "true");

    line.append(dots);
    terminal.append(line);

    // Wait 1–3 seconds before completing this line.
    await wait(1000 + Math.floor(Math.random() * 2001));
    dots.classList.remove("terminal-dots");
  }

  const done = document.createElement("p");
  done.textContent = "Simulation complete.";
  terminal.append(done);
}

runSimulation();