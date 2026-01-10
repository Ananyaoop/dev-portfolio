import { useEffect, useState } from "react";

function BootLoader({ onEnter }) {
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState("");
  const [done, setDone] = useState(false);

  // Progress bar logic
  useEffect(() => {
    if (progress >= 100) {
      setDone(true);
      return;
    }

    const timer = setTimeout(() => {
      const inc =
        progress < 70 ? Math.random() * 8 :
        progress < 90 ? Math.random() * 3 :
        Math.random() * 1.2;

      setProgress(p => Math.min(p + inc, 100));
    }, 200);

    return () => clearTimeout(timer);
  }, [progress]);

  // Dots animation
  useEffect(() => {
    if (done) return;

    const dotTimer = setInterval(() => {
      setDots(d => (d.length >= 3 ? "" : d + "."));
    }, 400);

    return () => clearInterval(dotTimer);
  }, [done]);

  return (
    <div id="boot-loader">
      <div className="boot-box">

        {!done && (
          <>
            {/* The 'boot-text' class now carries the glitch effect from index.css */}
            <div className="boot-text" data-text={`LOADING${dots}`}>
              LOADING{dots}
            </div>

            <div className="boot-bar">
              <div
                className="boot-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        )}

        {done && (
          <button className="btn" onClick={onEnter}>
            <strong>ENTER</strong>
          </button>
        )}

      </div>
    </div>
  );
}

export default BootLoader;