import React, { useState } from "react";
import ReactDOM from "react-dom/client";

import GrievancePage from "./Pages/GrievancePage.jsx";
import LandingPage from "./Pages/LandingPage.jsx";
import "./global.css";

const App = () => {
  const [currentPage, setCurrentPage] = useState("landing");
  const [selectedPerson, setSelectedPerson] = useState("");

  const handleSelect = (person) => {
    setSelectedPerson(person);
    setCurrentPage("grievance");
  };

  return (
    <div className="app-shell">
      {currentPage === "landing" ? (
        <LandingPage onSelect={handleSelect} />
      ) : (
        <GrievancePage selectedPerson={selectedPerson} />
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
