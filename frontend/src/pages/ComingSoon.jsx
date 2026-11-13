import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ComingSoon = ({ title }) => {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "1rem",
      padding: "2rem",
      textAlign: "center",
    }}>
      <h1 style={{ margin: 0, fontSize: "2rem", color: "#222" }}>{title}</h1>
      <p style={{ color: "#717171" }}>This feature is coming soon.</p>
      <button
        onClick={() => navigate("/manage-listings")}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 18px",
          background: "white",
          border: "1px solid #ebebeb",
          borderRadius: 999,
          cursor: "pointer",
          color: "#222",
        }}
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>
    </div>
  );
};

export default ComingSoon;