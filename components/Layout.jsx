import { useEffect, useState } from "react";
import LeftNav from "./LeftNav";
import Content from "./Content";
import Visual from "./Visual";        // The new Visual file
import MiscPanel from "./Misc";  // The new Panel file
import ChaosButton from "./ChaosButton";
import SystemVitals from "./SystemVitals";

function Layout() {
  const [activePanel, setActivePanel] = useState("whoami");
  const [showVitals, setShowVitals] = useState(false);

  useEffect(() => {
    window.showVitals = () => {
      setShowVitals(true);
      setTimeout(() => setShowVitals(false), 2600);
    };
    window.lockNavigation = () => {
      document.body.classList.add("nav-locked");
    };
  }, []);

  /* Sphere logic */
  useEffect(() => {
    if (!window.sphereState) return;

    switch (activePanel) {
      case "terminal":
        window.sphereState.rotationSpeed = 0.0005;
        window.sphereState.distortion = 0.35;
        break;
      case "skills":
        window.sphereState.rotationSpeed = 0.002;
        window.sphereState.distortion = 0.0;
        break;
      case "misc":
        // Even though hidden, we slow it down to save resources
        window.sphereState.rotationSpeed = 0.000; 
        window.sphereState.distortion = 0.0;
        break;
      default:
        window.sphereState.rotationSpeed = 0.0015;
        window.sphereState.distortion = 0.0;
    }
  }, [activePanel]);

  return (
    <>
      <main id="app">
        {/* LEFT COLUMN */}
        <LeftNav activePanel={activePanel} setActivePanel={setActivePanel} />

        {/* MIDDLE COLUMN */}
        {/* ✅ ADDED FLEXBOX CENTERING HERE */}
        <div 
          id="content-area" 
          style={{ 
            height: "100vh", 
            width: "100%", 
            display: "flex", 
            flexDirection: "column",
            alignItems: "center",     /* Vertically Center */
            justifyContent: "center"  /* Horizontally Center */
          }}
        >
           {activePanel === 'misc' ? (
             <MiscPanel />
           ) : (
             <Content activePanel={activePanel} />
           )}
        </div>

        {/* RIGHT COLUMN */}
        <Visual activePanel={activePanel} />
      </main>

      <ChaosButton />
      <SystemVitals visible={showVitals} />
    </>
  );
}

export default Layout;