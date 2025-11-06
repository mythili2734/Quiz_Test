import React, { useEffect, useState } from "react";

function Quiz({ category }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // ✅ Fetch questions from backend
  useEffect(() => {
    if (category) {
      fetch(`http://localhost:3500/getCategory/${category}`)
        .then((res) => res.json())
        .then((data) => setQuestions(data))
        .catch(() => setQuestions([]));
    }
  }, [category]);

  if (!category)
    return <p style={{ marginTop: "30px" }}>Please select a category 🎯</p>;

  if (!questions.length)
    return <p style={{ marginTop: "30px" }}>Loading questions...</p>;

  const q = questions[current];
  const options = [q.correctAnswer, ...q.incorrectAnswers].sort(
    () => Math.random() - 0.5
  );

  const handleAnswer = (chosen) => {
    setSelected(chosen);
    if (chosen === q.correctAnswer) {
      setFeedback("✅ Correct!");
      setScore((prev) => prev + 1);
    } else {
      setFeedback(`❌ Wrong! Correct answer: ${q.correctAnswer}`);
    }
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
      setFeedback("");
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
    setFeedback("");
  };

  if (finished) {
    return (
      <div style={styles.container}>
        <h2>🎉 Quiz Completed!</h2>
        <p style={{ fontSize: "1.2rem" }}>
          You scored {score} / {questions.length}
        </p>
        <button style={styles.button} onClick={restartQuiz}>
          🔁 Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>📘 Category: {category}</h2>
      <p>
        <b>
          Question {current + 1} of {questions.length}
        </b>
      </p>
      <p style={{ fontSize: "1.1rem" }}>Q: {q.question.text}</p>

      {options.map((opt, idx) => (
        <button
          key={idx}
          onClick={() => handleAnswer(opt)}
          disabled={!!selected}
          style={{
            ...styles.option,
            background:
              selected && opt === q.correctAnswer
                ? "#28a745"
                : selected && opt === selected
                ? "#dc3545"
                : "#f8f9fa",
            color: selected ? "white" : "black",
          }}
        >
          {opt}
        </button>
      ))}

      {feedback && <p style={{ marginTop: "10px" }}>{feedback}</p>}

      {selected && (
        <button style={styles.nextBtn} onClick={nextQuestion}>
          {current + 1 === questions.length ? "Finish 🏁" : "Next ➡️"}
        </button>
      )}

      <p style={{ marginTop: "15px", fontWeight: "bold" }}>⭐ Score: {score}</p>
    </div>
  );
}

// ✅ Inline styles for a clean look
const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    width: "400px",
    margin: "30px auto",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
  },
  button: {
    background: "#007bff",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  option: {
    display: "block",
    width: "100%",
    margin: "10px 0",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  nextBtn: {
    background: "#17a2b8",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default Quiz;
