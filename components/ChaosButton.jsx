import { useEffect } from "react";

function ChaosButton() {
  function activateChaos() {
    document.body.classList.add("chaos-mode");

    // optional global flag
    window.__CHAOS__ = true;
  }

  // expose for terminal
  useEffect(() => {
    window.enableChaos = activateChaos;
  }, []);

  return (
    <div id="chaos-wrapper">
      <button id="chaos-btn" onClick={activateChaos}>
        ☢
      </button>

      <svg className="ring-text" viewBox="0 0 100 100">
        <path
          id="ring-path"
          d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
          fill="none"
        />
        <text>
          <textPath href="#ring-path">
            DO NOT CLICK •404•
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export default ChaosButton;
