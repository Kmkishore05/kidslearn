import React, { useState } from 'react';
import '../../Components/Module2/Module2.css';
import sci from "../../assets/sci.png";
import win from "../../assets/sciw.gif";

function Science() {
  const [answers, setAnswers] = useState({
    answer1: '',
    answer2: '',
    answer3: '',
    answer4: '',
    answer5: '',
    answer6: '',
    answer7: '',
    answer8: '',
    answer9: '',
    answer10: '',
  });

  const [score, setScore] = useState(null);
  const [retake, setRetake] = useState(false);

  const handleAnswerChange = (question, value) => {
    setAnswers(prev => ({ ...prev, [question]: value }));
  };

  const calculateScore = () => {
    let newScore = 0;
    const correctAnswers = {
      answer1: 'C', // Biology
      answer2: 'A', // Physics
      answer3: 'D', // Chemistry
      answer4: 'B', // Biology
      answer5: 'C', // Physics
      answer6: 'A', // Chemistry
      answer7: 'D', // Biology
      answer8: 'B', // Physics
      answer9: 'A', // Chemistry
      answer10: 'C', // General Science
    };

    Object.keys(correctAnswers).forEach(answerKey => {
      if (answers[answerKey] === correctAnswers[answerKey]) {
        newScore += 10; // Each question is worth 10 points
      }
    });

    setScore(newScore);
    setRetake(newScore < 50);
  };

  return (
    <div className='body5'>
      <div className="article-page">
        <h1 className="article-title">Introduction to Natural Sciences</h1>
        <p className="article-author">by ScienceWorld</p>
        <div className="article-content">
          <img src={sci} alt="Natural Sciences" className="article-image" />
          
          <h2>Biology</h2>
          <p>Biology is the study of living organisms and their interactions with the environment. It encompasses a wide range of topics, including genetics, ecology, anatomy, and physiology. Understanding biology helps us comprehend the complexities of life and the processes that sustain it.</p>
          
          <h2>Physics</h2>
          <p>Physics is the fundamental science that explores the nature and properties of matter and energy. It deals with concepts such as force, motion, energy, and the structure of atoms. Physics principles are essential for understanding how the universe behaves at both macroscopic and microscopic levels.</p>
          
          <h2>Chemistry</h2>
          <p>Chemistry is the scientific study of substances, their properties, compositions, and the reactions they undergo. It bridges physics and biology by explaining the molecular interactions that underpin physical phenomena and biological processes.</p>
          
          <h2>Quiz</h2>
          {score === null ? (
            <div>
              <p>Test your knowledge about Biology, Physics, and Chemistry with the following quiz:</p>
              <img src={win} alt="Natural Sciences" className="article-image" />
              <div className="quiz">
                {/* Question 1 */}
                <div className="question">
                  <p>1. What is the powerhouse of the cell?</p>
                  <label>
                    <input
                      type="radio"
                      name="q1"
                      value="A"
                      onChange={() => handleAnswerChange('answer1', 'A')}
                    /> 
                    Nucleus
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q1"
                      value="B"
                      onChange={() => handleAnswerChange('answer1', 'B')}
                    /> 
                    Ribosome
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q1"
                      value="C"
                      onChange={() => handleAnswerChange('answer1', 'C')}
                    /> 
                    Mitochondria
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q1"
                      value="D"
                      onChange={() => handleAnswerChange('answer1', 'D')}
                    /> 
                    Golgi apparatus
                  </label>
                </div>
                
                {/* Question 2 */}
                <div className="question">
                  <p>2. What is Newton's First Law of Motion also known as?</p>
                  <label>
                    <input
                      type="radio"
                      name="q2"
                      value="A"
                      onChange={() => handleAnswerChange('answer2', 'A')}
                    /> 
                    Law of Inertia
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q2"
                      value="B"
                      onChange={() => handleAnswerChange('answer2', 'B')}
                    /> 
                    Law of Acceleration
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q2"
                      value="C"
                      onChange={() => handleAnswerChange('answer2', 'C')}
                    /> 
                    Law of Action-Reaction
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q2"
                      value="D"
                      onChange={() => handleAnswerChange('answer2', 'D')}
                    /> 
                    Law of Gravity
                  </label>
                </div>
                
                {/* Question 3 */}
                <div className="question">
                  <p>3. What is the chemical symbol for gold?</p>
                  <label>
                    <input
                      type="radio"
                      name="q3"
                      value="A"
                      onChange={() => handleAnswerChange('answer3', 'A')}
                    /> 
                    Ag
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q3"
                      value="B"
                      onChange={() => handleAnswerChange('answer3', 'B')}
                    /> 
                    Gd
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q3"
                      value="C"
                      onChange={() => handleAnswerChange('answer3', 'C')}
                    /> 
                    Go
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q3"
                      value="D"
                      onChange={() => handleAnswerChange('answer3', 'D')}
                    /> 
                    Au
                  </label>
                </div>
                
                {/* Question 4 */}
                <div className="question">
                  <p>4. Which organ is responsible for filtering and purifying blood in the human body?</p>
                  <label>
                    <input
                      type="radio"
                      name="q4"
                      value="A"
                      onChange={() => handleAnswerChange('answer4', 'A')}
                    /> 
                    Heart
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q4"
                      value="B"
                      onChange={() => handleAnswerChange('answer4', 'B')}
                    /> 
                    Kidneys
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q4"
                      value="C"
                      onChange={() => handleAnswerChange('answer4', 'C')}
                    /> 
                    Liver
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q4"
                      value="D"
                      onChange={() => handleAnswerChange('answer4', 'D')}
                    /> 
                    Lungs
                  </label>
                </div>
                
                {/* Question 5 */}
                <div className="question">
                  <p>5. What is the speed of light in a vacuum?</p>
                  <label>
                    <input
                      type="radio"
                      name="q5"
                      value="A"
                      onChange={() => handleAnswerChange('answer5', 'A')}
                    /> 
                    300,000 km/s
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q5"
                      value="B"
                      onChange={() => handleAnswerChange('answer5', 'B')}
                    /> 
                    150,000 km/s
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q5"
                      value="C"
                      onChange={() => handleAnswerChange('answer5', 'C')}
                    /> 
                    299,792 km/s
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q5"
                      value="D"
                      onChange={() => handleAnswerChange('answer5', 'D')}
                    /> 
                    250,000 km/s
                  </label>
                </div>
                
                {/* Question 6 */}
                <div className="question">
                  <p>6. What is the pH value of pure water at 25°C?</p>
                  <label>
                    <input
                      type="radio"
                      name="q6"
                      value="A"
                      onChange={() => handleAnswerChange('answer6', 'A')}
                    /> 
                    7
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q6"
                      value="B"
                      onChange={() => handleAnswerChange('answer6', 'B')}
                    /> 
                    0
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q6"
                      value="C"
                      onChange={() => handleAnswerChange('answer6', 'C')}
                    /> 
                    14
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q6"
                      value="D"
                      onChange={() => handleAnswerChange('answer6', 'D')}
                    /> 
                    1
                  </label>
                </div>
                
                {/* Question 7 */}
                <div className="question">
                  <p>7. Which process do plants use to convert sunlight into chemical energy?</p>
                  <label>
                    <input
                      type="radio"
                      name="q7"
                      value="A"
                      onChange={() => handleAnswerChange('answer7', 'A')}
                    /> 
                    Respiration
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q7"
                      value="B"
                      onChange={() => handleAnswerChange('answer7', 'B')}
                    /> 
                    Transpiration
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q7"
                      value="C"
                      onChange={() => handleAnswerChange('answer7', 'C')}
                    /> 
                    Fermentation
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q7"
                      value="D"
                      onChange={() => handleAnswerChange('answer7', 'D')}
                    /> 
                    Photosynthesis
                  </label>
                </div>
                
                {/* Question 8 */}
                <div className="question">
                  <p>8. Who proposed the theory of general relativity?</p>
                  <label>
                    <input
                      type="radio"
                      name="q8"
                      value="A"
                      onChange={() => handleAnswerChange('answer8', 'A')}
                    /> 
                    Isaac Newton
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q8"
                      value="B"
                      onChange={() => handleAnswerChange('answer8', 'B')}
                    /> 
                    Albert Einstein
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q8"
                      value="C"
                      onChange={() => handleAnswerChange('answer8', 'C')}
                    /> 
                    Galileo Galilei
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q8"
                      value="D"
                      onChange={() => handleAnswerChange('answer8', 'D')}
                    /> 
                    Niels Bohr
                  </label>
                </div>
                
                {/* Question 9 */}
                <div className="question">
                  <p>9. What is the most abundant gas in Earth's atmosphere?</p>
                  <label>
                    <input
                      type="radio"
                      name="q9"
                      value="A"
                      onChange={() => handleAnswerChange('answer9', 'A')}
                    /> 
                    Nitrogen
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q9"
                      value="B"
                      onChange={() => handleAnswerChange('answer9', 'B')}
                    /> 
                    Oxygen
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q9"
                      value="C"
                      onChange={() => handleAnswerChange('answer9', 'C')}
                    /> 
                    Carbon Dioxide
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q9"
                      value="D"
                      onChange={() => handleAnswerChange('answer9', 'D')}
                    /> 
                    Hydrogen
                  </label>
                </div>
                
                {/* Question 10 */}
                <div className="question">
                  <p>10. Which scientist is known for the law of universal gravitation?</p>
                  <label>
                    <input
                      type="radio"
                      name="q10"
                      value="A"
                      onChange={() => handleAnswerChange('answer10', 'A')}
                    /> 
                    Thomas Edison
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q10"
                      value="B"
                      onChange={() => handleAnswerChange('answer10', 'B')}
                    /> 
                    Nikola Tesla
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q10"
                      value="C"
                      onChange={() => handleAnswerChange('answer10', 'C')}
                    /> 
                    Isaac Newton
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="q10"
                      value="D"
                      onChange={() => handleAnswerChange('answer10', 'D')}
                    /> 
                    Stephen Hawking
                  </label>
                </div>
                
                <button className="submit-button" onClick={calculateScore}>Submit Quiz</button>
              </div>
            </div>
          ) : (
            <div className="score-display">
              <h2>Your Score: {score}</h2>
              {retake ? (
                <div>
                  <p>You may need to review the content again. Consider reading more about these science topics and then try the quiz again!</p>
                  <button className="retake-button" onClick={() => {setScore(null); setAnswers({
                    answer1: '',
                    answer2: '',
                    answer3: '',
                    answer4: '',
                    answer5: '',
                    answer6: '',
                    answer7: '',
                    answer8: '',
                    answer9: '',
                    answer10: '',
                  });}}>Retake Quiz</button>
                </div>
              ) : (
                <div>
                  <p>Great job! You have a solid understanding of these science topics.</p>
                  <button className="retake-button" onClick={() => {setScore(null); setAnswers({
                    answer1: '',
                    answer2: '',
                    answer3: '',
                    answer4: '',
                    answer5: '',
                    answer6: '',
                    answer7: '',
                    answer8: '',
                    answer9: '',
                    answer10: '',
                  });}}>Try Again</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Science;
