import { useEffect, useRef, useState } from "react";

function Terminal() {
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const endRef = useRef(null);

  /* Auto scroll */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  /* Boot sequence */
  useEffect(() => {
    const bootLines = [
      "Powering on ...",
      "Establishing connection to aaryaman.dev",
      "Loading modules you probably can't comprehend",
      "Logged in as guest. Root access? Dream on.",
      "Type help if you need a lifeline."
    ];

    let i = 0;
    const timer = setInterval(() => {
      setLines(prev => [...prev, bootLines[i]]);
      i++;
      if (i >= bootLines.length) clearInterval(timer);
    }, 350);

    return () => clearInterval(timer);
  }, []);

  function print(text = "") {
    setLines(prev => [...prev, text]);
  }

  function runCommand(cmd) {
    switch (cmd) {
      case "help":
        print("Available commands: whoami, fortune, caffeine");
        break;
        case "enter":
  print("Entering system...");
  if (window.enterWebsite) window.enterWebsite();
  break;

case "nuke":
  print("⚠️ PROTOCOL 147 INITIATED");
  print("GOODBYE.");

  if (window.implode && window.supernova) {
  window.implode(() => window.supernova());
} else {
  print("⚠️ Particle system not ready.");
}
  break;
      case "whoami":
        print("You are Aaryaman. Probably overengineering again.");
        break;
      default:
        print(`Command not found: ${cmd}`);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      if (!input.trim()) return;
      print(`$ ${input}`);
      runCommand(input.trim());
      setHistory(h => [...h, input]);
      setHistoryIndex(-1);
      setInput("");
    }
  }

  return (
    <div id="terminal-box">
      <div id="terminal-output">
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="input-line">
        <span className="prompt">$</span>
        <input
          id="terminal-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <span className="cursor">█</span>
      </div>

      {/* LABEL INSIDE SAME GLASS */}
      <div className="terminal-label">Terminal</div>
    </div>
  );
}

export default Terminal;
