import React from "react";

/* =========================================
   COMPONENT 2: CHECKLIST
========================================= */
function Checklist() {
  return (
    <div id="checklist">
      <input defaultChecked name="r" type="checkbox" id="opt1" />
      <label htmlFor="opt1">Build Portfolio OS</label>
      
      <input name="r" type="checkbox" id="opt2" />
      <label htmlFor="opt2">Sleep before 3 AM</label>
      
      <input name="r" type="checkbox" id="opt3" />
      <label htmlFor="opt3">Touch Grass</label>
    </div>
  );
}

/* =========================================
   COMPONENT 3: MINECRAFT TORCH
========================================= */
function Torch() {
  return (
    <div className="torch-container">
      <input type="checkbox" id="torch-switch" defaultChecked />
      <div className="torch">
        <div className="t-head">
          <div className="t-face t-top">
            <div></div><div></div><div></div><div></div>
          </div>
          <div className="t-face t-left">
            <div></div><div></div><div></div><div></div>
          </div>
          <div className="t-face t-right">
            <div></div><div></div><div></div><div></div>
          </div>
        </div>
        <div className="t-stick">
          <div className="t-side t-side-left">
            {[...Array(16)].map((_, i) => <div key={i} />)}
          </div>
          <div className="t-side t-side-right">
            {[...Array(16)].map((_, i) => <div key={i} />)}
          </div>
        </div>
      </div>
      <label htmlFor="torch-switch" style={{position:"absolute", inset:0, cursor:"pointer", zIndex:20}}></label>
      <div className="simple-text">Click me!</div>
    </div>
  );
}

/* --- 2. THE MAIN PANEL EXPORT --- */

export default function MiscPanel() {
  return (
    <section className="panel active">
      <h2 style={{ color: "#ff4d4f" }}>Miscellaneous</h2>
      <p style={{ opacity: 0.7, marginBottom: "30px" }}>
        Things that didn't fit anywhere else. So I put them here.
      </p>

      {/* This container aligns the toys in a row */}
      <div className="misc-toys">
        <Checklist />
        <Torch />
      </div>
    </section>
  );
}