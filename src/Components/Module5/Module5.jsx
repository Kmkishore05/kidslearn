import React, { useState } from 'react';
import '../../Components/Module2/Module2.css';
import geo2 from "../../assets/geo2.gif";
import geo from "../../assets/geo.gif";

function Geology() {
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
      answer1: 'A',
      answer2: 'C',
      answer3: 'B',
      answer4: 'D',
      answer5: 'A',
      answer6: 'B',
      answer7: 'C',
      answer8: 'D',
      answer9: 'A',
      answer10: 'B',
    };

    Object.keys(correctAnswers).forEach(answerKey => {
      if (answers[answerKey] === correctAnswers[answerKey]) {
        newScore += 10; // Total score of 100 for 10 questions
      }
    });

    setScore(newScore);
    setRetake(newScore < 50);
  };

  return (
    <div className='body5'>
      <div className="article-page">
        <h1 className="article-title">Introduction to Geology</h1>
        <p className="article-author">by EarthScienceExperts</p>
        <div className="article-content">
          <img src={geo2} alt="Geology" className="article-image" />
          <p>Geology is the study of the Earth's structure, its history, and the processes that shape it. It encompasses the study of rocks, minerals, and the dynamic processes that drive changes on the Earth's surface and interior. Understanding geology helps us learn about natural hazards, resources, and the history of our planet.</p>

          <h2>History of Geology</h2>
          <p>The study of geology dates back to ancient times when early civilizations observed and documented Earth's materials and processes. Notable figures like James Hutton and Charles Lyell made significant contributions to modern geological understanding with their work on Earth's processes and time scales.</p>

          <h2>Core Concepts in Geology</h2>
          <p>Key concepts in geology include plate tectonics, rock cycles, sedimentology, and mineralogy. Plate tectonics explains the movement of Earth's lithospheric plates, while the rock cycle describes the transformation of rocks through various geological processes.</p>

          <h2>Applications of Geology</h2>

          <p>Geology has practical applications in resource extraction, environmental management, and natural hazard assessment. Geologists work to find and manage natural resources like minerals, oil, and gas, and they help mitigate the impact of natural disasters like earthquakes and volcanic eruptions.</p>

          <h2>The Future of Geology</h2>
          <p>The future of geology involves advancing technologies and methodologies, such as remote sensing, geophysical surveys, and computer modeling. These tools will enhance our ability to understand Earth's processes and manage its resources more effectively.</p>

          <h2>Quiz</h2>
          {score === null ? (
            <div>
              <p>Test your knowledge of geology with the following quiz:</p>
              <img src={geo} alt="Geology" className="article-image" />
              <div className="quiz">
                <div className="question">
                  <p>1. What is the theory of plate tectonics?</p>
                  <label><input type="radio" name="q1" value="A" onChange={() => handleAnswerChange('answer1', 'A')} /> The Earth's lithosphere is divided into several plates that move over the asthenosphere</label>
                  <label><input type="radio" name="q1" value="B" onChange={() => handleAnswerChange('answer1', 'B')} /> The Earth is composed of a single rigid shell</label>
                  <label><input type="radio" name="q1" value="C" onChange={() => handleAnswerChange('answer1', 'C')} /> The Earth's surface is static and does not change</label>
                  <label><input type="radio" name="q1" value="D" onChange={() => handleAnswerChange('answer1', 'D')} /> The Earth's crust is made entirely of oceanic crust</label>
                </div>
                <div className="question">
                  <p>2. What type of rock forms from the cooling and solidification of magma?</p>
                  <label><input type="radio" name="q2" value="A" onChange={() => handleAnswerChange('answer2', 'A')} /> Sedimentary rock</label>
                  <label><input type="radio" name="q2" value="B" onChange={() => handleAnswerChange('answer2', 'B')} /> Metamorphic rock</label>
                  <label><input type="radio" name="q2" value="C" onChange={() => handleAnswerChange('answer2', 'C')} /> Igneous rock</label>
                  <label><input type="radio" name="q2" value="D" onChange={() => handleAnswerChange('answer2', 'D')} /> Organic rock</label>
                </div>
                <div className="question">
                  <p>3. What process is responsible for the formation of sedimentary rocks?</p>
                  <label><input type="radio" name="q3" value="A" onChange={() => handleAnswerChange('answer3', 'A')} /> Erosion and deposition</label>
                  <label><input type="radio" name="q3" value="B" onChange={() => handleAnswerChange('answer3', 'B')} /> Melting and cooling</label>
                  <label><input type="radio" name="q3" value="C" onChange={() => handleAnswerChange('answer3', 'C')} /> Metamorphism</label>
                  <label><input type="radio" name="q3" value="D" onChange={() => handleAnswerChange('answer3', 'D')} /> Crystal formation</label>
                </div>
                <div className="question">
                  <p>4. What is the primary driving force behind plate tectonics?</p>
                  <label><input type="radio" name="q4" value="A" onChange={() => handleAnswerChange('answer4', 'A')} /> Solar radiation</label>
                  <label><input type="radio" name="q4" value="B" onChange={() => handleAnswerChange('answer4', 'B')} /> Ocean currents</label>
                  <label><input type="radio" name="q4" value="C" onChange={() => handleAnswerChange('answer4', 'C')} /> Wind patterns</label>
                  <label><input type="radio" name="q4" value="D" onChange={() => handleAnswerChange('answer4', 'D')} /> Mantle convection</label>
                </div>
                <div className="question">
                  <p>5. What type of boundary occurs when two tectonic plates move past each other horizontally?</p>
                  <label><input type="radio" name="q5" value="A" onChange={() => handleAnswerChange('answer5', 'A')} /> Divergent boundary</label>
                  <label><input type="radio" name="q5" value="B" onChange={() => handleAnswerChange('answer5', 'B')} /> Convergent boundary</label>
                  <label><input type="radio" name="q5" value="C" onChange={() => handleAnswerChange('answer5', 'C')} /> Transform boundary</label>
                  <label><input type="radio" name="q5" value="D" onChange={() => handleAnswerChange('answer5', 'D')} /> Static boundary</label>
                </div>
                <div className="question">
                  <p>6. What is the process of weathering?</p>
                  <label><input type="radio" name="q6" value="A" onChange={() => handleAnswerChange('answer6', 'A')} /> The breakdown of rocks into smaller particles</label>
                  <label><input type="radio" name="q6" value="B" onChange={() => handleAnswerChange('answer6', 'B')} /> The formation of new rocks from molten material</label>
                  <label><input type="radio" name="q6" value="C" onChange={() => handleAnswerChange('answer6', 'C')} /> The movement of rocks from one location to another</label>
                  <label><input type="radio" name="q6" value="D" onChange={() => handleAnswerChange('answer6', 'D')} /> The chemical transformation of minerals</label>
                </div>
                <div className="question">
                  <p>7. What is a mineral's hardness measured by?</p>
                  <label><input type="radio" name="q7" value="A" onChange={() => handleAnswerChange('answer7', 'A')} /> Mohs scale</label>
                  <label><input type="radio" name="q7" value="B" onChange={() => handleAnswerChange('answer7', 'B')} /> Richter scale</label>
                  <label><input type="radio" name="q7" value="C" onChange={() => handleAnswerChange('answer7', 'C')} /> Beaufort scale</label>
                  <label><input type="radio" name="q7" value="D" onChange={() => handleAnswerChange('answer7', 'D')} /> Fujita scale</label>
                </div>
                <div className="question">
                  <p>8. What type of rock is formed from the alteration of existing rocks through heat and pressure?</p>
                  <label><input type="radio" name="q8" value="A" onChange={() => handleAnswerChange('answer8', 'A')} /> Igneous rock</label>
                  <label><input type="radio" name="q8" value="B" onChange={() => handleAnswerChange('answer8', 'B')} /> Sedimentary rock</label>
                  <label><input type="radio" name="q8" value="C" onChange={() => handleAnswerChange('answer8', 'C')} /> Metamorphic rock</label>
                  <label><input type="radio" name="q8" value="D" onChange={() => handleAnswerChange('answer8', 'D')} /> Organic rock</label>
                </div>
                <div className="question">
                  <p>9. What geological feature is typically formed at a divergent plate boundary?</p>
                  <label><input type="radio" name="q9" value="A" onChange={() => handleAnswerChange('answer9', 'A')} /> Mid-ocean ridge</label>
                  <label><input type="radio" name="q9" value="B" onChange={() => handleAnswerChange('answer9', 'B')} /> Mountain range</label>
                  <label><input type="radio" name="q9" value="C" onChange={() => handleAnswerChange('answer9', 'C')} /> Volcanic island arc</label>
                  <label><input type="radio" name="q9" value="D" onChange={() => handleAnswerChange('answer9', 'D')} /> Rift valley</label>
                </div>
                <div className="question">
                  <p>10. What is the term for molten rock that reaches the Earth's surface?</p>
                  <label><input type="radio" name="q10" value="A" onChange={() => handleAnswerChange('answer10', 'A')} /> Magma</label>
                  <label><input type="radio" name="q10" value="B" onChange={() => handleAnswerChange('answer10', 'B')} /> Lava</label>
                  <label><input type="radio" name="q10" value="C" onChange={() => handleAnswerChange('answer10', 'C')} /> Ash</label>
                  <label><input type="radio" name="q10" value="D" onChange={() => handleAnswerChange('answer10', 'D')} /> Gas</label>
                </div>
                <button className="submit-button" onClick={calculateScore}>Submit Quiz</button>
              </div>
            </div>
          ) : (
            <div className="score-display">
              <h2>Your Score: {score}</h2>
              {retake ? (
                <div>
                  <p>You may need to review geology concepts again. Consider revisiting geological principles and then try the quiz again!</p>
                  <button className="retake-button" onClick={() => setScore(null)}>Retake Quiz</button>
                </div>
              ) : (
                <div>
                  <p>Great job! You have a strong grasp of geology.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Geology;
