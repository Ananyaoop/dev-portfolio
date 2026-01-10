import { useState, useEffect, useRef } from "react";

/* =========================
   1. HACKER SCRAMBLE COMPONENT
========================= */

const CYBER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

function HackerText({ text, className }) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);

  const scramble = () => {
    let iteration = 0;

    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText((prev) =>
        text
          .split("")
          .map((letter, index) => {
            // If we have passed this index, show the real letter
            if (index < iteration) {
              return text[index];
            }
            // Otherwise, show a random cyber character
            return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)];
          })
          .join("")
      );

      // Control the speed (smaller increment = slower resolve)
      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
      }
      
      iteration += 1 / 3; 
    }, 30); // Speed of the character cycling
  };

  // Trigger scramble on mount and on hover
  return (
    <span 
      className={className} 
      onMouseEnter={scramble} 
      onClick={scramble} // Added click trigger too
    >
      {displayText}
    </span>
  );
}

/* =========================
   SMALL HELPERS
========================= */

function Sparkle({ children }) {
  return (
    <span className="sparkle-wrapper">
      <span className="sparkle-text">{children}</span>
      <span className="sparkle-dot" />
    </span>
  );
}

/* =========================
   WHOAMI PANEL
========================= */

function WhoAmI() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="panel whoami-panel active">
      {/* HEADER ROW: NAME + PROFILE */}
      <div className="whoami-header">
        
        {/* NAME + WARNING */}
        <div className="whoami-name-block">
          <h1 className="whoami-name">
            {/* UPDATED: Uses HackerText now */}
            Hi, I'm <HackerText text="Ananya" className="comic-text" />
          </h1>

          <p className="warning-line">
            ⚠ May contain unnecessary animations and bad decisions.
          </p>
        </div>

        {/* PROFILE */}
        <div
          className={`whoami-right ${hovered ? "hovered" : ""}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="profile-frame">
            <img
              src="https://i.pinimg.com/736x/5c/84/42/5c84428d983d26ce85a84f946e4ce8ab.jpg"
              alt="Ananya"
              className="profile-img"
            />
            {/* Added ring/label structure required by CSS */}
            <div className="profile-ring"></div>
            <div className="profile-label">hiiiii</div>
          </div>
        </div>
      </div>

      {/* BODY TEXT */}
      <div className="whoami-left">
        <p className="whoami-line">
          <span className="marker-highlight">Detail-obsessed.</span>{" "}
          <span className="muted">Still shipping.</span>
        </p>

        <p className="whoami-line">
          <Sparkle>Mildly Overengineered</Sparkle>
        </p>

        <p className="shrug purple">
          ¯\_(ツ)_/¯
        </p>
      </div>
    </section>
  );
}

export default WhoAmI;