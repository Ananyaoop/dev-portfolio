import Terminal from "./Terminal";
import WhoAmI from "./panels/WhoAmI";

function Content({ activePanel }) {
  return (
    <section id="content">

{activePanel === "whoami" && <WhoAmI />}


      {activePanel === "skills" && (
        <div className="panel active" id="skills">
          <h3>Core</h3>
          <p>JavaScript <br></br>
            C <br></br>
            MySQL <br></br>
            HTML & CSS <br></br>
            Python
            </p>
            <br></br>
          <h3>Creative/Interactive</h3>
          <p>React.js <br></br>
            Three.js <br></br>
            Figma
            </p>
            <br></br>
          <h3>Tools & Platforms</h3>
          <p>Git & GitHub <br></br>
            VS Code
          </p>
        </div>
      )}

      {activePanel === "terminal" && (
  <div className="panel terminal-panel">
    <Terminal />
  </div>
)}

      {activePanel === "misc" && (
        <div className="panel active" id="misc">
          <h2>Misc</h2>
        </div>
      )}

    </section>
  );
}

export default Content;
