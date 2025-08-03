import React, { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../../firebase'; 
import '../../Components/Module2/Module2.css';
import robo from "../../assets/robo.gif";
import robomed from "../../assets/med.gif";
import roboquiz from "../../assets/roboquiz.gif";

function Robots() {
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

  const calculateScore = async () => {
    let newScore = 0;
    const correctAnswers = {
      answer1: 'A',
      answer2: 'B',
      answer3: 'B',
      answer4: 'C',
      answer5: 'B',
      answer6: 'A',
      answer7: 'B',
      answer8: 'B',
      answer9: 'B',
      answer10: 'A',
    };

    Object.keys(correctAnswers).forEach(answerKey => {
      if (answers[answerKey] === correctAnswers[answerKey]) {
        newScore += 10; // 10 points for each correct answer, total 100 for 10 questions
      }
    });

    setScore(newScore);
    setRetake(newScore < 40);

    // Save score to Firestore
    await saveScoreToFirestore(newScore);
  };

  const saveScoreToFirestore = async (newScore) => {
    try {
      const user = auth.currentUser; // Ensure the user is authenticated
      if (user) {
        await addDoc(collection(db, "quizScores"), {
          userId: user.uid, // Store the user's UID
          score: newScore,
          timestamp: new Date(),
        });
        console.log("Score saved successfully!");
      } else {
        console.log("No user is signed in.");
      }
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  return (
    <div className='body5'>
      <div className="article-page">
        <h1 className="article-title">Exploring Robotics</h1>
        <p className="article-author">by kidslearn.com</p>
        <div className="article-content">
          <p>Robotics is an exciting and rapidly advancing field that combines engineering, <img src={robo} alt="Robotics" className="article-image" />computer science, and artificial intelligence to create machines capable of performing tasks autonomously or with human guidance. Here’s an overview of some key aspects of robotics:</p>
          
          <h2>History of Robotics</h2>
          <p>Robotics has a rich history, with roots tracing back to ancient civilizations. Early automata, like the mechanical birds and statues created by Greek engineers, laid the groundwork for modern robotics. The term "robot" was popularized by Karel Čapek's play R.U.R. in 1920, and since then, the field has evolved tremendously.</p>

          <h2>Types of Robots</h2>
          <p>Robots come in various forms, each designed for specific applications. Industrial robots are commonly used in manufacturing to automate repetitive tasks. Humanoid robots are designed to resemble humans and interact with people. Autonomous robots, such as drones and self-driving cars, operate independently in dynamic environments.</p>

          <h2>Artificial Intelligence in Robotics</h2>
          <p>Artificial intelligence (AI) plays a crucial role in modern robotics, enabling machines to learn from their environment, adapt to new situations, and perform tasks that require decision-making. Machine learning, a subset of AI, allows robots to improve their performance over time through experience.</p>

          <h2>Robotics in Medicine</h2>
          <img src={robomed} alt="Robotics in Medicine" className="article-image" />
          <p>Robots are revolutionizing the field of medicine, enhancing precision in surgeries, and providing assistance in rehabilitation and care. Surgical robots, like the da Vinci system, enable minimally invasive procedures with greater accuracy and control.</p>

          <h2>Future of Robotics</h2>
          <p>The future of robotics is full of possibilities, with ongoing research and development aimed at creating more intelligent, adaptable, and socially aware robots. Collaborative robots, or cobots, are designed to work alongside humans, enhancing productivity and safety in various industries.</p>

          <h2>Quiz</h2>
          {score === null ? (
            <div>
              <p>Test your knowledge about robotics with the following quiz:</p>
              <img src={roboquiz} alt="AI in Robotics" className="article-image" />
              <div className="quiz">
                <div className="question">
                  <p>1. Who popularized the term "robot"?</p>
                  <label><input type="radio" name="q1" value="A" onChange={() => handleAnswerChange('answer1', 'A')} /> Karel Čapek</label>
                  <label><input type="radio" name="q1" value="B" onChange={() => handleAnswerChange('answer1', 'B')} /> Isaac Asimov</label>
                  <label><input type="radio" name="q1" value="C" onChange={() => handleAnswerChange('answer1', 'C')} /> Nikola Tesla</label>
                  <label><input type="radio" name="q1" value="D" onChange={() => handleAnswerChange('answer1', 'D')} /> Alan Turing</label>
                </div>
                <div className="question">
                  <p>2. What is an industrial robot typically used for?</p>
                  <label><input type="radio" name="q2" value="A" onChange={() => handleAnswerChange('answer2', 'A')} /> Customer Service</label>
                  <label><input type="radio" name="q2" value="B" onChange={() => handleAnswerChange('answer2', 'B')} /> Manufacturing</label>
                  <label><input type="radio" name="q2" value="C" onChange={() => handleAnswerChange('answer2', 'C')} /> Space Exploration</label>
                  <label><input type="radio" name="q2" value="D" onChange={() => handleAnswerChange('answer2', 'D')} /> Medical Surgeries</label>
                </div>
                <div className="question">
                  <p>3. What technology enables robots to learn from their environment?</p>
                  <label><input type="radio" name="q3" value="A" onChange={() => handleAnswerChange('answer3', 'A')} /> GPS</label>
                  <label><input type="radio" name="q3" value="B" onChange={() => handleAnswerChange('answer3', 'B')} /> Machine Learning</label>
                  <label><input type="radio" name="q3" value="C" onChange={() => handleAnswerChange('answer3', 'C')} /> RFID</label>
                  <label><input type="radio" name="q3" value="D" onChange={() => handleAnswerChange('answer3', 'D')} /> Blockchain</label>
                </div>
                <div className="question">
                  <p>4. What is the primary use of surgical robots?</p>
                  <label><input type="radio" name="q4" value="A" onChange={() => handleAnswerChange('answer4', 'A')} /> Performing Open-Heart Surgery</label>
                  <label><input type="radio" name="q4" value="B" onChange={() => handleAnswerChange('answer4', 'B')} /> Physical Therapy</label>
                  <label><input type="radio" name="q4" value="C" onChange={() => handleAnswerChange('answer4', 'C')} /> Minimally Invasive Procedures</label>
                  <label><input type="radio" name="q4" value="D" onChange={() => handleAnswerChange('answer4', 'D')} /> Administering Medication</label>
                </div>
                <div className="question">
                  <p>5. What is a "cobot"?</p>
                  <label><input type="radio" name="q5" value="A" onChange={() => handleAnswerChange('answer5', 'A')} /> A robot that assists in surgery</label>
                  <label><input type="radio" name="q5" value="B" onChange={() => handleAnswerChange('answer5', 'B')} /> A collaborative robot</label>
                  <label><input type="radio" name="q5" value="C" onChange={() => handleAnswerChange('answer5', 'C')} /> A robot for space missions</label>
                  <label><input type="radio" name="q5" value="D" onChange={() => handleAnswerChange('answer5', 'D')} /> An autonomous drone</label>
                </div>
                <div className="question">
                  <p>6. What is an autonomous robot?</p>
                  <label><input type="radio" name="q6" value="A" onChange={() => handleAnswerChange('answer6', 'A')} /> A robot that operates without human intervention</label>
                  <label><input type="radio" name="q6" value="B" onChange={() => handleAnswerChange('answer6', 'B')} /> A robot that requires constant human control</label>
                  <label><input type="radio" name="q6" value="C" onChange={() => handleAnswerChange('answer6', 'C')} /> A robot designed for educational purposes</label>
                  <label><input type="radio" name="q6" value="D" onChange={() => handleAnswerChange('answer6', 'D')} /> A robot that is only used for space exploration</label>
                </div>
                <div className="question">
                  <p>7. Which of the following is a common application of service robots?</p>
                  <label><input type="radio" name="q7" value="A" onChange={() => handleAnswerChange('answer7', 'A')} /> Industrial assembly</label>
                  <label><input type="radio" name="q7" value="B" onChange={() => handleAnswerChange('answer7', 'B')} /> Household cleaning</label>
                  <label><input type="radio" name="q7" value="C" onChange={() => handleAnswerChange('answer7', 'C')} /> Space missions</label>
                  <label><input type="radio" name="q7" value="D" onChange={() => handleAnswerChange('answer7', 'D')} /> Manufacturing</label>
                </div>
                <div className="question">
                  <p>8. What does the term "machine learning" refer to in the context of robotics?</p>
                  <label><input type="radio" name="q8" value="A" onChange={() => handleAnswerChange('answer8', 'A')} /> Teaching robots to recognize human emotions</label>
                  <label><input type="radio" name="q8" value="B" onChange={() => handleAnswerChange('answer8', 'B')} /> Allowing robots to learn and improve from experience</label>
                  <label><input type="radio" name="q8" value="C" onChange={() => handleAnswerChange('answer8', 'C')} /> Programming robots with predefined tasks</label>
                  <label><input type="radio" name="q8" value="D" onChange={() => handleAnswerChange('answer8', 'D')} /> Using robots to assist in industrial processes</label>
                </div>
                <div className="question">
                  <p>9. What is a common use of humanoid robots?</p>
                  <label><input type="radio" name="q9" value="A" onChange={() => handleAnswerChange('answer9', 'A')} /> Industrial automation</label>
                  <label><input type="radio" name="q9" value="B" onChange={() => handleAnswerChange('answer9', 'B')} /> Customer service and interaction</label>
                  <label><input type="radio" name="q9" value="C" onChange={() => handleAnswerChange('answer9', 'C')} /> Space exploration</label>
                  <label><input type="radio" name="q9" value="D" onChange={() => handleAnswerChange('answer9', 'D')} /> Medical surgeries</label>
                </div>
               
                <div className="question">
                  <p>10. What role do sensors play in robots?</p>
                  <label><input type="radio" name="q10" value="A" onChange={() => handleAnswerChange('answer10', 'A')} /> Providing data about the robot's surroundings</label>
                  <label><input type="radio" name="q10" value="B" onChange={() => handleAnswerChange('answer10', 'B')} /> Enhancing the robot's physical strength</label>
                  <label><input type="radio" name="q10" value="C" onChange={() => handleAnswerChange('answer10', 'C')} /> Increasing the robot's speed</label>
                  <label><input type="radio" name="q10" value="D" onChange={() => handleAnswerChange('answer10', 'D')} /> Allowing robots to fly</label>
                </div>
                <button className="submit-button" onClick={calculateScore}>Submit</button>
              </div>
            </div>
          ) : (
            <div>
              <h2>Your Score: {score}</h2>
              {retake ? (
                <div>
                  <p>Your score is below 40. Please retake the quiz.</p>
                  <button onClick={() => setScore(null)}>Retake Quiz</button>
                </div>
              ) : (
                <p>Great job! You have completed the quiz.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Robots;
