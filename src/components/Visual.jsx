import React from "react";
import EarthScene from "./Particles"; // ✅ IMPORT THE SPHERE COMPONENT

/* =========================
   ASTRO SCENE (The Floating Astronaut)
========================= */
function AstroScene({ active }) {
  if (!active) return null;

  return (
    <div id="astro-visual" className="active" style={{ pointerEvents: 'none' }}>
      <div className="box-of-star1">
        {[...Array(7)].map((_, i) => <div key={i} className={`star star-position${i + 1}`} />)}
      </div>
      <div className="box-of-star2">
        {[...Array(7)].map((_, i) => <div key={i} className={`star star-position${i + 1}`} />)}
      </div>
      <div className="box-of-star3">
        {[...Array(7)].map((_, i) => <div key={i} className={`star star-position${i + 1}`} />)}
      </div>
      <div className="box-of-star4">
        {[...Array(7)].map((_, i) => <div key={i} className={`star star-position${i + 1}`} />)}
      </div>

      <div data-js="astro" className="astronaut">
        <div className="head" />
        <div className="arm arm-left" />
        <div className="arm arm-right" />
        <div className="body">
          <div className="panel-astro" />
        </div>
        <div className="leg leg-left" />
        <div className="leg leg-right" />
        <div className="schoolbag" />
      </div>
    </div>
  );
}

/* =========================
   MAIN VISUAL EXPORT
========================= */
export default function Visual({ activePanel }) {
  const isMisc = activePanel === 'misc';

  return (
    <aside id="visual" style={{ position: 'relative', height: '100%', width: '100%' }}>
      
      {/* 1. SPHERE CONTAINER */}
      <div 
        id="sphere-container" 
        style={{ 
          // Hide sphere ONLY on misc page, show everywhere else
          display: isMisc ? 'none' : 'block', 
          position: 'absolute', 
          inset: 0, 
          zIndex: 0 
        }}
      >
        {/* ✅ RENDER THE COMPONENT HERE */}
        <EarthScene />
      </div>

      {/* 2. ASTRONAUT SCENE */}
      <AstroScene active={isMisc} />
      
    </aside>
  );
}