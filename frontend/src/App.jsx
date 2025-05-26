import React, { useState } from "react";
import axios from "axios";
import "./App.css";

const categories = ["AI", "Math", "Fiction", "Philosophy", "Data Science"];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [predictions, setPredictions] = useState([]);
  const [secondRound, setSecondRound] = useState([]);
  const [introMessage, setIntroMessage] = useState("Pick a topic to begin!");

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    setSecondRound([]);
    setIntroMessage("");
    if (category) {
      axios
        .get(`http://localhost:5050/predict?category=${category}`)
        .then((res) => setPredictions(res.data))
        .catch((err) => console.error("Predictions error:", err));
    } else {
      setPredictions([]);
    }
  };

  const handleBookClick = (title) => {
    axios
      .get(`http://localhost:5050/predict?book=${encodeURIComponent(title)}`)
      .then((res) => setSecondRound(res.data))
      .catch((err) => console.error("Second-round predictions error:", err));
  };

  const handleReset = () => {
    setSelectedCategory("");
    setPredictions([]);
    setSecondRound([]);
    setIntroMessage("Pick a topic to begin!");
  };

  return (
    <div className="container">
      <h1 className="heading">AI-Powered Recommendations</h1>
      {introMessage && <p style={{ textAlign: "center" }}>{introMessage}</p>}

      <div className="section-title">Choose a Category</div>
      <select value={selectedCategory} onChange={handleCategoryChange}>
        <option value="">-- Select Category --</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {predictions.length > 0 && (
        <>
          <div className="section-title">Recommended Books</div>
          <div className="grid">
            {predictions.map((pred, index) => (
              <div
                key={index}
                className="card"
                onClick={() => handleBookClick(pred.title)}
                style={{ cursor: "pointer" }}
              >
                <h2>{pred.title}</h2>
                <p>Confidence: {Math.round(pred.confidence * 100)}%</p>
              </div>
            ))}
          </div>
        </>
      )}

      {secondRound.length > 0 && (
        <>
          <div className="section-title">You Might Also Like</div>
          <div className="grid">
            {secondRound.map((rec, index) => (
              <div key={index} className="card">
                <h2>{rec.title}</h2>
                <p>Confidence: {Math.round(rec.confidence * 100)}%</p>
              </div>
            ))}
          </div>
        </>
      )}

      {(predictions.length > 0 || secondRound.length > 0) && (
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <button onClick={handleReset}>Start Over</button>
        </div>
      )}
    </div>
  );
}

export default App;
