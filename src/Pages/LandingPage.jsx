import "./LandingPage.css";

const LandingPage = ({ onSelect }) => {
  return (
    <div className="landing-page">
      <video
        className="landing-video"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Background beach scene"
      >
        <source src="/landing_page_background/landing%20page%20background.mp4" type="video/mp4" />
      </video>
      <div className="video-overlay" aria-hidden="true" />

      <div className="landing-content">
        <div className="choice-row">
          <button type="button" className="choice-btn" onClick={() => onSelect("Akash")}>
            Akash
          </button>
          <button type="button" className="choice-btn" onClick={() => onSelect("Pragya")}>
            Pragya
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
