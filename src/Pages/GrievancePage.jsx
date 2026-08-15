import AngerLevel from "../components/AngerLevel/AngerLevel";
import SeveritySelector from "../components/SeveritySelector/SeveritySelector";
import MakeItUpMenu from "../components/MakeItUpMenu/MakeItUpMenu";
import { useState } from "react";
import "./GrievancePage.css";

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
      <video
        className="main-background-video"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Background coastline"
      >
        <source src="/main_page_backgrounf/main%20page%20background.mp4" type="video/mp4" />
      </video>
      <div className="page-overlay" aria-hidden="true" />
      <div className="content-stack">
        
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
