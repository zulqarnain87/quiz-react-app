import { useEffect, useState } from "react";
import "./App.css"; // styles import

function App() {
  //  States
  const [questions, setQuestions] = useState([]); // all quiz questions
  const [index, setIndex] = useState(0); // current question number
  const [answer, setAnswer] = useState(""); // selected option
  const [score, setScore] = useState(0); // correct answers count
  const [finished, setFinished] = useState(false); // quiz end or not

  //  Load questions from API (only once when app loads)
  useEffect(() => {
    fetch("https://the-trivia-api.com/v2/questions?limit=10")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          question: item.question.text,
          options: [item.correctAnswer, ...item.incorrectAnswers].sort(
            () => Math.random() - 0.5
          ),
          correct: item.correctAnswer,
        }));
        setQuestions(formatted);
      });
  }, []);

  //  Handle Next / Finish button
  const nextQuestion = () => {
    if (answer === questions[index].correct) {
      setScore(score + 1); // increase score if correct
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1); // go to next question
      setAnswer(""); // reset selection
    } else {
      setFinished(true); // quiz finished
    }
  };

  //  Restart quiz
  const restartQuiz = () => {
    setIndex(0);
    setScore(0);
    setAnswer("");
    setFinished(false);
  };

  //  Show loading screen
  if (questions.length === 0) return <h2 className="loading">Loading...</h2>;

  //  Show result screen
  if (finished) {
    return (
      <div className="result">
        <h1>🎉 Quiz Finished!</h1>
        <p>
          Your Score: <b>{score}</b> / {questions.length}
        </p>
        <button className="btn" onClick={restartQuiz}>
          Restart Quiz
        </button>
      </div>
    );
  }

  //  Show questions screen
  return (
    <div className="quiz-container">
      <h1 className="title">Quiz App</h1>

      <div className="question-box">
        <h2>
          Question {index + 1} / {questions.length}
        </h2>
        <p className="question">{questions[index].question}</p>
      </div>

      <div className="options">
        {questions[index].options.map((opt, i) => (
          <label key={i} className="option">
            <input
              type="radio"
              value={opt}
              checked={answer === opt}
              onChange={(e) => setAnswer(e.target.value)}
            />
            {opt}
          </label>
        ))}
      </div>

      <button
        className="btn"
        disabled={!answer}
        onClick={nextQuestion}
      >
        {index === questions.length - 1 ? "Finish" : "Next"}
      </button>
    </div>
  );
}

export default App;
