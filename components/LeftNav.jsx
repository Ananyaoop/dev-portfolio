function LeftNav({ activePanel, setActivePanel }) {
  const items = [
    "whoami",
    "skills",
    "terminal",
    "misc"
  ];

  return (
    <aside id="left">
      <nav className="side-nav">
        {items.map(item => (
          <button
            key={item}
            onClick={() => setActivePanel(item)}
            className={activePanel === item ? "active" : ""}
          >
            → {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default LeftNav;
