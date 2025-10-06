import React, { useState, useEffect } from "react";
import QuoteCard from "./Components/QuoteCard";

function App() {
  const [quotes, setQuotes] = useState([]);
  const [currentQuote, setCurrentQuote] = useState({ quote: "", author: "" });
  const [bgColor, setBgColor] = useState("#f5f5f5");

  // Fetch quotes from local JSON file (simulates API call)
  useEffect(() => {
    fetch("/quotes.json")
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data);
        setCurrentQuote(data[Math.floor(Math.random() * data.length)]);
      })
      .catch((err) => console.error("Failed to load quotes:", err));
  }, []);

  const generateQuote = () => {
    if (quotes.length === 0) return;

    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);

    // Random background color
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setBgColor(randomColor);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: bgColor,
      transition: "background-color 0.5s"
    }}>
      <QuoteCard quote={currentQuote.quote} author={currentQuote.author} />
      <button
        onClick={generateQuote}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        New Quote
      </button>
    </div>
  );
}

export default App;
