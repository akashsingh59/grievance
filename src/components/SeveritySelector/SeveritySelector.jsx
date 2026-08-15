import "./SeveritySelector.css";

const SeveritySelector = ({ anger, severity, setSeverity }) => {
  const glow = Math.min(0.55, 0.2 + anger / 250);

  return (
    <div className="severity-card" style={{ "--severity-glow": glow }}>
      <h3>How serious is this?</h3>

      <div className="severity-options">
        <label className="severity-option">
          <input
            type="radio"
            name="severity"
            value="annoyed"
            checked={severity === "annoyed"}
            onChange={(e) => setSeverity(e.target.value)}
          />
          Just annoyed
        </label>
        
        <label className="severity-option">
        <input
            type="radio"
            name="severity"
            value="annoyed"
            checked={severity === "annoyed"}
            onChange={(e) => setSeverity(e.target.value)}
          />
          a little sad because i miss you
        </label>

        <label className="severity-option">
          <input
            type="radio"
            name="severity"
            value="low-key"
            checked={severity === "low-key"}
            onChange={(e) => setSeverity(e.target.value)}
          />
          Low-key mad
        </label>

        <label className="severity-option">
          <input
            type="radio"
            name="severity"
            value="hurt"
            checked={severity === "hurt"}
            onChange={(e) => setSeverity(e.target.value)}
          />
          Actually hurt
        </label>

        <label className="severity-option serious">
          <input
            type="radio"
            name="severity"
            value="talk"
            checked={severity === "talk"}
            onChange={(e) => setSeverity(e.target.value)}
          />
          We need to talk
        </label>
      </div>
    </div>
  );
};

export default SeveritySelector;
