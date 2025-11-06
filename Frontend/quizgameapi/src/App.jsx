import React, { useState } from "react";
import Quiz from "./Quiz";
import "./App.css"

function App() {
  const [category, setCategory] = useState("");
  const [start, setStart] = useState(false);

  const categories = [
    "science",
    "film_and_tv",
    "music",
    "geography",
    "history",
    "food_and_drink",
    "sport_and_leisure"
  ];

  const handleStart = () => {
    if (category) setStart(true);
    else alert("Please select a category!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🎯 Simple Quiz App</h1>

      {!start ? (
        <>
          <h3>Select Category</h3>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: "8px", borderRadius: "8px" }}
          >
            <option value="">-- Choose --</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <br />
          <button
            onClick={handleStart}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              borderRadius: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Start Quiz 🚀
          </button>
        </>
      ) : (
        <Quiz category={category} />
      )}
    </div>
  );
}

export default App;