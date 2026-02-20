import "./AngerLevel.css";
import { useEffect, useState } from "react";

const getEmoji = (anger) => {
  if (anger < 15) return "\uD83D\uDE0C";
  if (anger < 30) return "\uD83D\uDE42";
  if (anger < 45) return "\uD83D\uDE10";
  if (anger < 60) return "\uD83D\uDE20";
  if (anger < 75) return "\uD83D\uDE21";
  if (anger < 90) return "\uD83E\uDD2C";
  return "\uD83D\uDD25";
};

const AngerLevel = ({ anger, onCommit }) => {
  const [draftAnger, setDraftAnger] = useState(anger);

  useEffect(() => {
    setDraftAnger(anger);
  }, [anger]);

  const getBackgroundColor = () => {
    const hue = Math.max(0, 232 - draftAnger * 1.55);
    const saturation = Math.min(78, 50 + draftAnger * 0.22);
    const lightness = Math.max(15, 26 - draftAnger * 0.09);

    return `hsl(${hue} ${saturation}% ${lightness}%)`;
  };

  const commitValue = (value) => {
    if (onCommit) {
      onCommit(Number(value));
    }
  };

  return (
    <div className="anger-card" style={{ backgroundColor: getBackgroundColor() }}>
      <h3>Anger Level</h3>
      <p className="anger-score">{draftAnger}/100</p>

      <div className="anger-emoji" style={{ transform: `scale(${1 + draftAnger / 270})` }}>
        {getEmoji(draftAnger)}
      </div>

      <input
        aria-label="Anger level"
        type="range"
        min="0"
        max="100"
        value={draftAnger}
        onChange={(e) => setDraftAnger(Number(e.target.value))}
        onPointerUp={(e) => commitValue(e.currentTarget.value)}
        onKeyUp={(e) => commitValue(e.currentTarget.value)}
        onBlur={(e) => commitValue(e.currentTarget.value)}
      />
    </div>
  );
};

export default AngerLevel;
