import { useState } from "react";
import "./angerLevel.css";


const AngerLevelSlider = () => {
  const [angerLevel, setAngerLevel] = useState(20);

  // derive emoji
 const getEmoji = () => {
  if (angerLevel < 15) return "😌";
  if (angerLevel < 30) return "🙂";
  if (angerLevel < 45) return "😐";
  if (angerLevel < 60) return "😠";
  if (angerLevel < 75) return "😡";
  if (angerLevel < 90) return "🤬";
  return "🔥";
};


  // derive background color
  const getBackgroundColor = () => {
  const r = Math.round(249 - angerLevel * 0.7);
  const g = Math.round(197 - angerLevel * 1.2);
  const b = Math.round(209 - angerLevel * 1.6);

  return `rgb(${r}, ${g}, ${b})`;
};


  return (
    <>
    

    <div
      className="anger-container"
      style={{ backgroundColor: getBackgroundColor() }}
    >
      <h3>Anger Level</h3>

       <div
  className="emoji"
  style={{
    transform: `scale(${1 + angerLevel / 300})`
  }}
>
  {getEmoji()}
</div>

      <input
        type="range"
        min="0"
        max="100"
        value={angerLevel}
        onChange={(e) => setAngerLevel(Number(e.target.value))}
      />

    </div>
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
    
    
    </>

  );
};

export default AngerLevelSlider;
