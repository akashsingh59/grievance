import AngerLevel from "../components/AngerLevel/AngerLevel";
import SeveritySelector from "../components/SeveritySelector/SeveritySelector";
import MakeItUpMenu from "../components/MakeItUpMenu/MakeItUpMenu";
import { memo, useState } from "react";
import "./GrievancePage.css";

const AnimatedBackdrop = memo(() => (
  <>
    <div className="animated-scene" aria-hidden="true">
      <div className="starfield">
        <span className="star star-1" />
        <span className="star star-2" />
        <span className="star star-3" />
        <span className="star star-4" />
        <span className="star star-5" />
        <span className="star star-6" />
        <span className="star star-7" />
        <span className="star star-8" />
        <span className="star star-9" />
        <span className="star star-10" />
        <span className="star star-11" />
        <span className="star star-12" />
        <span className="star star-13" />
        <span className="star star-14" />
      </div>
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="fog fog-1" />
      <div className="fog fog-2" />
      <div className="asteroid asteroid-1" />
      <div className="asteroid asteroid-2" />
      <div className="asteroid asteroid-3" />
      <div className="asteroid asteroid-4" />
      <div className="asteroid asteroid-5" />
      <div className="asteroid asteroid-6" />
      <div className="snowfall" aria-hidden="true">
        <span className="snow snow-1" />
        <span className="snow snow-2" />
        <span className="snow snow-3" />
        <span className="snow snow-4" />
        <span className="snow snow-5" />
        <span className="snow snow-6" />
        <span className="snow snow-7" />
        <span className="snow snow-8" />
        <span className="snow snow-9" />
        <span className="snow snow-10" />
        <span className="snow snow-11" />
        <span className="snow snow-12" />
      </div>
      <div className="flower">
        <span className="stem" />
        <span className="leaf leaf-left" />
        <span className="leaf leaf-right" />
        <span className="petal petal-1" />
        <span className="petal petal-2" />
        <span className="petal petal-3" />
        <span className="petal petal-4" />
        <span className="flower-center" />
      </div>
    </div>
    <div className="bg-orb orb-a" />
    <div className="bg-orb orb-b" />
    <div className="bg-orb orb-c" />
  </>
));

const GrievancePage = () => {
  const [anger, setAnger] = useState(20);
  const [severity, setSeverity] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const canSubmit = severity && selectedOptions.length > 0;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit || isSending) return;

    setSubmitError("");
    setIsSending(true);

    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8787";
      const response = await fetch(`${apiUrl}/api/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          anger,
          severity,
          selectedOptions,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const rawText = data ? "" : await response.text().catch(() => "");
        const missing = Array.isArray(data?.missingConfig) && data.missingConfig.length > 0
          ? `Missing: ${data.missingConfig.join(", ")}`
          : "";
        const details = [data?.error, missing, data?.hint]
          .filter(Boolean)
          .join(" | ");
        const detail = details || rawText || `Failed to send email (HTTP ${response.status}).`;
        throw new Error(detail);
      }

      setIsSubmitted(true);
    } catch (error) {
      const message = error?.message || "";
      if (message.toLowerCase().includes("failed to fetch")) {
        setSubmitError("Backend not reachable. Start server with `npm run server`.");
      } else {
        setSubmitError(message || "Failed to send email.");
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="grievance-page">
      <AnimatedBackdrop />
      <div className="content-stack">
        <header className="page-header">
          
          <h1>Grievance Form</h1>
          
          <p className="mood-readout">Current mood index: {anger}/100</p>
        </header>
        <form className="grievance-form" onSubmit={handleSubmit}>
          <div className="form-section section-one">
            <AngerLevel anger={anger} onCommit={setAnger} />
          </div>
          <div className="form-section section-two">
            <SeveritySelector
              anger={anger}
              severity={severity}
              setSeverity={setSeverity}
            />
          </div>
          <div className="form-section section-three">
            <MakeItUpMenu
              selected={selectedOptions}
              setSelected={setSelectedOptions}
            />
          </div>
          <button
            className="submit-btn"
            type="submit"
            disabled={!canSubmit || isSending}
          >
            {isSending ? "Sending..." : "Submit Grievance"}
          </button>
          {isSubmitted && !submitError && (
            <p className="submit-message">✅ Submitted and sent via email.</p>
          )}
          {submitError && <p className="submit-message">{submitError}</p>}
        </form>
      </div>
    </div>
  );
};
  

export default GrievancePage;
