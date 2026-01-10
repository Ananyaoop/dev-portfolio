import { useEffect, useState } from "react";

function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  // Load theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    const light = saved === "light";

    setIsLight(light);
    document.documentElement.setAttribute("data-theme", saved);

    if (window.updateSphereTheme) {
      window.updateSphereTheme(light);
    }
  }, []);

  function toggleTheme() {
    const nextIsLight = !isLight;
    const nextTheme = nextIsLight ? "light" : "dark";

    setIsLight(nextIsLight);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);

    if (window.updateSphereTheme) {
      window.updateSphereTheme(nextIsLight);
    }
  }

  return (
    <label
      className="bb8-toggle"
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 1000
      }}
    >
      <input
        className="bb8-toggle__checkbox"
        type="checkbox"
        // ✅ FIX: Invert checked state. 
        // Unchecked (Day Visual) = Light Mode. 
        // Checked (Night Visual) = Dark Mode.
        checked={!isLight}
        onChange={toggleTheme}
      />

      <div className="bb8-toggle__container">
        {/* 🌌 Background scenery */}
        <div className="bb8-toggle__scenery">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="bb8-toggle__star" />
          ))}
          <div className="tatto-1" />
          <div className="tatto-2" />
          <div className="gomrassen" />
          <div className="hermes" />
          <div className="chenini" />
          <div className="bb8-toggle__cloud" />
          <div className="bb8-toggle__cloud" />
          <div className="bb8-toggle__cloud" />
        </div>

        {/* 🤖 BB-8 */}
        <div className="bb8">
          <div className="bb8__head-container">
            <div className="bb8__antenna" />
            <div className="bb8__antenna" />
            <div className="bb8__head" />
          </div>
          <div className="bb8__body" />
        </div>

        {/* Shadow */}
        <div className="artificial__hidden">
          <div className="bb8__shadow" />
        </div>
      </div>
    </label>
  );
}

export default ThemeToggle;