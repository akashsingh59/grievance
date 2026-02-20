import { useState } from "react";
import "./severitySelector.css";

const SeveritySelector = () => {
  const [severity, setSeverity] = useState("");

  return (
    <div className="severity-container">
      <h3>How serious is this?</h3>

      <div className="radio-group">
        <label>
          <input
            type="radio"
            name="severity"
            value="annoyed"
            onChange={(e) => setSeverity(e.target.value)}
          />
          Just annoyed
        </label>

        <label>
          <input
            type="radio"
            name="severity"
            value="low-key"
            onChange={(e) => setSeverity(e.target.value)}
          />
          Low-key mad
        </label>

        <label>
          <input
            type="radio"
            name="severity"
            value="hurt"
            onChange={(e) => setSeverity(e.target.value)}
          />
          Actually hurt
        </label>

        <label className="serious">
          <input
            type="radio"
            name="severity"
            value="talk"
            onChange={(e) => setSeverity(e.target.value)}
          />
          We need to talk
        </label>
      </div>

      {/* Conditional Rendering */}
      {severity === "talk" && (
        <textarea
          className="grievance-text"
          rows="4"
          placeholder="This feels important. Tell me what’s really bothering you — I’m listening."
        />
      )}
    </div>
  );
};

export default SeveritySelector;
