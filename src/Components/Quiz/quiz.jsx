import React, { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function Quiz() {
  const [quiz, setQuiz] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [generatingQuiz, setGeneratingQuiz] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function generateQuiz(e) {
    setGeneratingQuiz(true);
    e.preventDefault();
    setQuiz([{ question: "Generating quiz..." }]);
    setSubmitted(false);

    try {
      const response = await axios.get(
        "https://opentdb.com/api.php?amount=5&category=9&difficulty=medium&type=multiple"
      );

      if (response.data.results && response.data.results.length > 0) {
        const generatedQuiz = response.data.results.map((item, index) => {
          const options = [...item.incorrect_answers, item.correct_answer].sort(() => Math.random() - 0.5);
          return {
            id: index + 1,
            question: item.question,
            options: options,
            correctOption: item.correct_answer,
          };
        });

        setQuiz(generatedQuiz);
      } else {
        setQuiz([{ question: "No questions available. Please try again later." }]);
      }
    } catch (error) {
      console.error("Error generating quiz:", error);
      setQuiz([{ question: "Sorry - Something went wrong. Please try again!" }]);
    }

    setGeneratingQuiz(false);
  }

  function handleAnswerChange(questionId, selectedOption) {
    setUserAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: selectedOption,
    }));
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function handleRefresh() {
    setQuiz([]);
    setUserAnswers({});
    setSubmitted(false);
  }

  useEffect(() => {
    if (quiz.length > 0) {
      console.log("Quiz updated:", quiz);
    }
  }, [quiz]);

  return (
    <div className="app-container">
      <form onSubmit={generateQuiz} className="form-container">
        <a target="_blank" rel="noopener noreferrer" className="header-link">
          <span>BrainBOX</span>
          <small> powered by kidslearn.com</small>
        </a>
        <button
          type="submit"
          className={`submit-button ${generatingQuiz ? "disabled" : ""}`}
          disabled={generatingQuiz}
        >
          Generate Quiz
        </button>
      </form>
      <div className="quiz-container">
        {quiz && quiz.length > 0 && quiz.map((item) => (
          <div key={item.id} className="quiz-item">
            <ReactMarkdown>{item.question}</ReactMarkdown>
            {item.options.map((option, index) => (
              <label key={index} className="quiz-option">
                <input
                  type="radio"
                  name={`question-${item.id}`}
                  value={option}
                  onChange={() => handleAnswerChange(item.id, option)}
                  disabled={submitted}
                />
                {option}
              </label>
            ))}
            {submitted && (
              <p className="correct-answer">
                Correct answer: {item.correctOption}
              </p>
            )}
          </div>
        ))}
        {quiz && quiz.length === 0 && !generatingQuiz && (
          <p>No quiz available. Please try generating again.</p>
        )}
        {quiz && quiz.length > 0 && !generatingQuiz && !submitted && (
          <button className="submit-button" onClick={handleSubmit}>
            Submit Quiz
          </button>
        )}
        {submitted && (
          <button className="refresh-button" onClick={handleRefresh}>
            Refresh
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
