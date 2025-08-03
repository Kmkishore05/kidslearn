import React, { useState } from 'react';
import '../../Components/Module2/Module2.css';
import cup from "../../assets/cup.gif";
import time from "../../assets/time.gif";

function Maths() {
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
    answer11: '', 
    answer12: '',
    answer13: '',
    answer14: '',
    answer15: '',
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
      answer2: 'B',
      answer3: 'C',
      answer4: 'D',
      answer5: 'A',
      answer6: 'C',
      answer7: 'B',
      answer8: 'D',
      answer9: 'A',
      answer10: 'A',
      answer11: 'B', // New correct answers
      answer12: 'A',
      answer13: 'D',
      answer14: 'C',
      answer15: 'B',
    };

    Object.keys(correctAnswers).forEach(answerKey => {
      if (answers[answerKey] === correctAnswers[answerKey]) {
        newScore += 6.67; // Adjusted to ensure total score is 100 for 15 questions
      }
    });

    setScore(newScore);
    setRetake(newScore < 40);
  };

  return (
    <div className='body5'>
      <div className="article-page">
        <h1 className="article-title">Exploring Algebra</h1>
        <p className="article-author">by kidslearn.com</p>
        <div className="article-content">

          <p>Algebra is a branch of mathematics dealing with symbols and the 
          <img src={time} alt="Algebra" className="article-image" />rules for manipulating those symbols. It's a unifying thread of almost all of mathematics and includes everything from solving elementary equations to studying abstractions such as groups, rings, and fields.</p>

          <h2>History of Algebra</h2>
          <p>Algebra dates back to ancient civilizations, where it emerged as a way to solve problems involving unknown values. The word "algebra" comes from the Arabic word "al-jabr," meaning "reunion of broken parts," and was introduced by the Persian mathematician Al-Khwarizmi in the 9th century. His works laid the foundations for modern algebra.</p>

          <h2>Key Concepts in Algebra</h2>
          <p>In algebra, we use symbols (usually letters) to represent unknown values or variables. These variables are combined using mathematical operations to form equations. Solving an equation involves finding the value of the variable that makes the equation true.</p>
          <p>Other important concepts in algebra include polynomials, factoring, functions, and inequalities. These concepts are fundamental to higher-level mathematics and are widely applied in science and engineering.</p>

          <h2>Applications of Algebra</h2>
          <p>Algebra is used in many fields, including science, engineering, economics, and medicine. In science, algebraic equations describe relationships between variables, such as force, mass, and acceleration in physics. In economics, algebra is used to model and solve problems involving supply and demand, cost, and profit.</p>
          <p>Algebra also plays a key role in computer science, where algorithms are designed using algebraic principles to solve complex problems efficiently.</p>

          <h2>Future of Algebra</h2>
          <p>As mathematics continues to evolve, algebra remains a central component of new discoveries and applications. With the rise of data science and artificial intelligence, algebraic methods are increasingly important in analyzing and interpreting large datasets.</p>
          <p>The future of algebra holds exciting possibilities, with ongoing research pushing the boundaries of what we can solve and understand using mathematical symbols and structures.</p>

          <h2>Quiz</h2>
          {score === null ? (
            <div>
              <p>Test your knowledge about algebra with the following quiz:</p>
              <img src={cup} alt="Algebra" className="article-image" />
              <div className="quiz">
                <div className="question">
                  <p>1. What is the origin of the word "algebra"?</p>
                  <label><input type="radio" name="q1" value="A" onChange={() => handleAnswerChange('answer1', 'A')} /> Arabic</label>
                  <label><input type="radio" name="q1" value="B" onChange={() => handleAnswerChange('answer1', 'B')} /> Latin</label>
                  <label><input type="radio" name="q1" value="C" onChange={() => handleAnswerChange('answer1', 'C')} /> Greek</label>
                  <label><input type="radio" name="q1" value="D" onChange={() => handleAnswerChange('answer1', 'D')} /> Sanskrit</label>
                </div>
                <div className="question">
                  <p>2. What does the variable 'x' typically represent in an equation?</p>
                  <label><input type="radio" name="q2" value="A" onChange={() => handleAnswerChange('answer2', 'A')} /> A constant</label>
                  <label><input type="radio" name="q2" value="B" onChange={() => handleAnswerChange('answer2', 'B')} /> An unknown value</label>
                  <label><input type="radio" name="q2" value="C" onChange={() => handleAnswerChange('answer2', 'C')} /> A solution</label>
                  <label><input type="radio" name="q2" value="D" onChange={() => handleAnswerChange('answer2', 'D')} /> A function</label>
                </div>
                <div className="question">
                  <p>3. What is the process of finding the value of 'x' in an equation called?</p>
                  <label><input type="radio" name="q3" value="A" onChange={() => handleAnswerChange('answer3', 'A')} /> Factoring</label>
                  <label><input type="radio" name="q3" value="B" onChange={() => handleAnswerChange('answer3', 'B')} /> Solving</label>
                  <label><input type="radio" name="q3" value="C" onChange={() => handleAnswerChange('answer3', 'C')} /> Simplifying</label>
                  <label><input type="radio" name="q3" value="D" onChange={() => handleAnswerChange('answer3', 'D')} /> Graphing</label>
                </div>
                <div className="question">
                  <p>4. What is a polynomial?</p>
                  <label><input type="radio" name="q4" value="A" onChange={() => handleAnswerChange('answer4', 'A')} /> An equation with one term</label>
                  <label><input type="radio" name="q4" value="B" onChange={() => handleAnswerChange('answer4', 'B')} /> An equation with two terms</label>
                  <label><input type="radio" name="q4" value="C" onChange={() => handleAnswerChange('answer4', 'C')} /> An equation with multiple terms</label>
                  <label><input type="radio" name="q4" value="D" onChange={() => handleAnswerChange('answer4', 'D')} /> A type of function</label>
                </div>
                <div className="question">
                  <p>5. What is a function in algebra?</p>
                  <label><input type="radio" name="q5" value="A" onChange={() => handleAnswerChange('answer5', 'A')} /> A mathematical relationship between two sets</label>
                  <label><input type="radio" name="q5" value="B" onChange={() => handleAnswerChange('answer5', 'B')} /> A graph</label>
                  <label><input type="radio" name="q5" value="C" onChange={() => handleAnswerChange('answer5', 'C')} /> An equation</label>
                  <label><input type="radio" name="q5" value="D" onChange={() => handleAnswerChange('answer5', 'D')} /> A solution</label>
                </div>
                <div className="question">
                  <p>6. Which mathematician is known for introducing the term "algebra"?</p>
                  <label><input type="radio" name="q6" value="A" onChange={() => handleAnswerChange('answer6', 'A')} /> Euclid</label>
                  <label><input type="radio" name="q6" value="B" onChange={() => handleAnswerChange('answer6', 'B')} /> Pythagoras</label>
                  <label><input type="radio" name="q6" value="C" onChange={() => handleAnswerChange('answer6', 'C')} /> Al-Khwarizmi</label>
                  <label><input type="radio" name="q6" value="D" onChange={() => handleAnswerChange('answer6', 'D')} /> Archimedes</label>
                </div>
                <div className="question">
                  <p>7. What is the main purpose of using algebra in problem-solving?</p>
                  <label><input type="radio" name="q7" value="A" onChange={() => handleAnswerChange('answer7', 'A')} /> To visualize data</label>
                  <label><input type="radio" name="q7" value="B" onChange={() => handleAnswerChange('answer7', 'B')} /> To find unknown values</label>
                  <label><input type="radio" name="q7" value="C" onChange={() => handleAnswerChange('answer7', 'C')} /> To perform calculations</label>
                  <label><input type="radio" name="q7" value="D" onChange={() => handleAnswerChange('answer7', 'D')} /> To create graphs</label>
                </div>
                <div className="question">
                  <p>8. In which field is algebra extensively applied besides mathematics?</p>
                  <label><input type="radio" name="q8" value="A" onChange={() => handleAnswerChange('answer8', 'A')} /> Literature</label>
                  <label><input type="radio" name="q8" value="B" onChange={() => handleAnswerChange('answer8', 'B')} /> Medicine</label>
                  <label><input type="radio" name="q8" value="C" onChange={() => handleAnswerChange('answer8', 'C')} /> Art</label>
                  <label><input type="radio" name="q8" value="D" onChange={() => handleAnswerChange('answer8', 'D')} /> Computer Science</label>
                </div>
                <div className="question">
                  <p>9. What is an equation?</p>
                  <label><input type="radio" name="q9" value="A" onChange={() => handleAnswerChange('answer9', 'A')} /> A statement that two expressions are equal</label>
                  <label><input type="radio" name="q9" value="B" onChange={() => handleAnswerChange('answer9', 'B')} /> A formula for solving problems</label>
                  <label><input type="radio" name="q9" value="C" onChange={() => handleAnswerChange('answer9', 'C')} /> A type of function</label>
                  <label><input type="radio" name="q9" value="D" onChange={() => handleAnswerChange('answer9', 'D')} /> A mathematical operation</label>
                </div>
                <div className="question">
                  <p>10. How is algebra used in engineering?</p>
                  <label><input type="radio" name="q10" value="A" onChange={() => handleAnswerChange('answer10', 'A')} /> For designing algorithms</label>
                  <label><input type="radio" name="q10" value="B" onChange={() => handleAnswerChange('answer10', 'B')} /> For creating software</label>
                  <label><input type="radio" name="q10" value="C" onChange={() => handleAnswerChange('answer10', 'C')} /> For constructing models</label>
                  <label><input type="radio" name="q10" value="D" onChange={() => handleAnswerChange('answer10', 'D')} /> For managing databases</label>
                </div>
                <div className="question">
                  <p>11. What is a quadratic equation?</p>
                  <label><input type="radio" name="q11" value="A" onChange={() => handleAnswerChange('answer11', 'A')} /> An equation with one variable and the highest power of 2</label>
                  <label><input type="radio" name="q11" value="B" onChange={() => handleAnswerChange('answer11', 'B')} /> An equation with multiple variables</label>
                  <label><input type="radio" name="q11" value="C" onChange={() => handleAnswerChange('answer11', 'C')} /> An equation with the highest power of 3</label>
                  <label><input type="radio" name="q11" value="D" onChange={() => handleAnswerChange('answer11', 'D')} /> An equation with a single term</label>
                </div>
                <div className="question">
                  <p>12. What is the purpose of factoring in algebra?</p>
                  <label><input type="radio" name="q12" value="A" onChange={() => handleAnswerChange('answer12', 'A')} /> To simplify expressions</label>
                  <label><input type="radio" name="q12" value="B" onChange={() => handleAnswerChange('answer12', 'B')} /> To solve equations</label>
                  <label><input type="radio" name="q12" value="C" onChange={() => handleAnswerChange('answer12', 'C')} /> To find roots of polynomials</label>
                  <label><input type="radio" name="q12" value="D" onChange={() => handleAnswerChange('answer12', 'D')} /> To determine limits</label>
                </div>
                <div className="question">
                  <p>13. What does the term "linear equation" refer to?</p>
                  <label><input type="radio" name="q13" value="A" onChange={() => handleAnswerChange('answer13', 'A')} /> An equation where variables are raised to a power of 1</label>
                  <label><input type="radio" name="q13" value="B" onChange={() => handleAnswerChange('answer13', 'B')} /> An equation involving multiple terms</label>
                  <label><input type="radio" name="q13" value="C" onChange={() => handleAnswerChange('answer13', 'C')} /> An equation with complex numbers</label>
                  <label><input type="radio" name="q13" value="D" onChange={() => handleAnswerChange('answer13', 'D')} /> An equation with exponential terms</label>
                </div>
                <div className="question">
                  <p>14. What is an inequality in algebra?</p>
                  <label><input type="radio" name="q14" value="A" onChange={() => handleAnswerChange('answer14', 'A')} /> A statement showing the relationship between two expressions</label>
                  <label><input type="radio" name="q14" value="B" onChange={() => handleAnswerChange('answer14', 'B')} /> A type of function</label>
                  <label><input type="radio" name="q14" value="C" onChange={() => handleAnswerChange('answer14', 'C')} /> A graph with multiple lines</label>
                  <label><input type="radio" name="q14" value="D" onChange={() => handleAnswerChange('answer14', 'D')} /> An equation with multiple variables</label>
                </div>
                <div className="question">
                  <p>15. What is the purpose of using algebraic expressions?</p>
                  <label><input type="radio" name="q15" value="A" onChange={() => handleAnswerChange('answer15', 'A')} /> To represent relationships between quantities</label>
                  <label><input type="radio" name="q15" value="B" onChange={() => handleAnswerChange('answer15', 'B')} /> To solve geometric problems</label>
                  <label><input type="radio" name="q15" value="C" onChange={() => handleAnswerChange('answer15', 'C')} /> To analyze statistical data</label>
                  <label><input type="radio" name="q15" value="D" onChange={() => handleAnswerChange('answer15', 'D')} /> To perform calculus operations</label>
                </div>
              </div>
              <button onClick={calculateScore}>Submit Quiz</button>
            </div>
          ) : (
            <div>
              <p>Your score: {score.toFixed(2)} / 100</p>
              {retake ? (
                <p>You scored below 40. Please retake the quiz.</p>
              ) : (
                <p>Great job! You scored {score.toFixed(2)}.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Maths;
