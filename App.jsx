import { useState } from "react";
import Layout from "./components/Layout";
import BootLoader from "./components/BootLoader";
import Cursor from "./components/Cursor";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      {/* 🌗 BB-8 THEME TOGGLE */}
      <ThemeToggle />

      {/* 🖱️ CUSTOM CURSOR */}
      <Cursor />

      {/* 🧠 BOOT SCREEN */}
      {!booted && <BootLoader onEnter={() => setBooted(true)} />}

      {/* 🧩 MAIN SITE */}
      {booted && <Layout />}
    </>
  );
}

export default App;