function SystemVitals({ visible }) {
  if (!visible) return null;

  return (
    <div id="system-vitals">
      <div className="vitals-box">
        <div className="vitals-label">SYSTEM VITALS</div>

        <div className="loading">
          <svg width="64" height="48" viewBox="0 0 64 48">
            <polyline
              points="0.157 23.954,14 23.954,21.843 48,43 0,50 24,64 24"
              id="back"
            />
            <polyline
              points="0.157 23.954,14 23.954,21.843 48,43 0,50 24,64 24"
              id="front"
            />
          </svg>
        </div>

        <div className="vitals-text">Stabilizing system...</div>
      </div>
    </div>
  );
}

export default SystemVitals;
