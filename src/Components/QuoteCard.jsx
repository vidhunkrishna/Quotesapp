import React from "react";

export default function QuoteCard({ quote, author }) {
  return (
    <div style={{
      padding: "20px",
      border: "1px solid grey",
      borderRadius: "10px",
      textAlign: "center",
      width: "400px",
      margin: "50px auto",
      backgroundColor: "#f5f5f5"
    }}>
      <p style={{ fontStyle: "italic", fontSize: "18px" }}>"{quote}"</p>
      <h4 style={{ marginTop: "10px", color: "#555" }}>- {author}</h4>
    </div>
  );
}
