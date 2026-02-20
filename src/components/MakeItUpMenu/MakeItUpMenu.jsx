import "./MakeItUpMenu.css";

const options = [
  "Chocolate",
  "Apology hug",
  "Long walk & talk",
  "Food delivery",
  "Surprise date",
  "You decide \uD83D\uDE0F",
];

const MakeItUpMenu = ({ selected, setSelected }) => {
  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="makeup-card">
      <h3>How should I make it up to you?</h3>
      <p className="makeup-subtitle">Pick one or stack multiple peace offerings.</p>

      <div className="makeup-options">
        {options.map((option, index) => (
          <label key={option} className="makeup-option" style={{ animationDelay: `${index * 90}ms` }}>
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => toggleOption(option)}
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
};

export default MakeItUpMenu;
