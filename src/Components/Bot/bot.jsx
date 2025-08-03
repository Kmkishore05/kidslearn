import React, { useState, useRef } from "react";
import "./bot.css";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function Bot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isGeneratingAnswer, setIsGeneratingAnswer] = useState(false);
  const [isEditMode, setIsEditMode] = useState(true); // Start in edit mode by default
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isProcessing = useRef(false); // Use ref to track processing state
  const apiKey = "AIzaSyDGSsS_af_94OcQKGES7fvKW0XbJkSG-sE";

  async function generateAnswer(e) {
    if (e) e.preventDefault();

    if (isProcessing.current) return; 
    isProcessing.current = true;

    setIsGeneratingAnswer(true);
    setAnswer("Generating . . . ");
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
        {
          contents: [{ parts: [{ text: question }] }], // Use the current question directly
        }
      );

      const generatedText = response.data.candidates[0].content.parts[0].text;
      setAnswer(generatedText);
      setIsEditMode(false);
      speak(generatedText);
    } catch (error) {
      console.error("Error generating answer:", error);
      const errorMessage = "Sorry - Something went wrong. Please try again!";
      setAnswer(errorMessage);
      speak(errorMessage);
    } finally {
      setIsGeneratingAnswer(false);
      isProcessing.current = false; // Reset processing state
    }
  }

  function handleEdit() {
    setIsEditMode(true);
  }

  function handleRefresh() {
    setQuestion("");
    setAnswer("");
    setIsEditMode(true); // Set back to edit mode for new question
  }

  function handleVoiceRecognition() {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Your browser doesn't support speech recognition.");
      return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setAnswer("Listening...");
      setIsListening(true);
    };

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript); // Update the question state directly
      setIsEditMode(false);
      await generateAnswer(); // Generate the answer with the latest question
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      const errorMessage = "Sorry, I didn't catch that. Please try again.";
      setAnswer(errorMessage);
      speak(errorMessage);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }

  function speak(text) {
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = "en-US";
      speech.onerror = (event) => {
        console.error("Speech synthesis error:", event.error);
      };
      speech.onstart = () => setIsSpeaking(true);
      speech.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(speech);
    } else {
      console.error("Speech Synthesis not supported in this browser.");
    }
  }

  return (
    <div className={`app-container ${isListening ? "listening" : ""}`}>
      <form onSubmit={generateAnswer} className="form-container">
        <a target="_blank" rel="noopener noreferrer" className="header-link">
          <span>BrainBOX</span>
          <small> powered by kidslearn.com</small>
        </a>
        {isEditMode ? (
          <textarea
            required
            className="textarea"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask BrainBOX"
          ></textarea>
        ) : (
          <div className="question-container">
            <p className="user-question">{question}</p>
            <button
              type="button"
              className="edit-button1"
              onClick={handleEdit}
            >
              Ask
            </button>
          </div>
        )}
        <button
          type="submit"
          className={`submit-button ${isGeneratingAnswer ? "disabled" : ""}`}
          disabled={isGeneratingAnswer}
        >
          Send
        </button>
        <button
          type="button"
          className="voice-button"
          onClick={handleVoiceRecognition}
        >
          🎤 Speak
        </button>
        {isSpeaking && (
          <button type="button" className="stop-button" onClick={stopSpeaking}>
            🛑 Stop
          </button>
        )}
      </form>
      <div className="answer-container">
        <ReactMarkdown className="answer-text">{answer}</ReactMarkdown>
        {answer && !isGeneratingAnswer && (
          <button className="refresh-button" onClick={handleRefresh}>
            Refresh
          </button>
        )}
      </div>
      {/* Only show wave effect when listening */}
      {isListening && (
        <div className="wave-container">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
        </div>
      )}
    </div>
  );
}

export default Bot;
