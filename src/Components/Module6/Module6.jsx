import React, { useState } from 'react';
import '../../Components/Module2/Module2.css';

function Logic() {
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
      answer1: 'B',
      answer2: 'D',
      answer3: 'A',
      answer4: 'C',
      answer5: 'B',
      answer6: 'A',
      answer7: 'D',
      answer8: 'C',
      answer9: 'A',
      answer10: 'D',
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
        <h1 className="article-title">Introduction to Logical Reasoning</h1>
        <p className="article-author">by ReasoningExperts</p>
        <div className="article-content">
          <p>Logical reasoning is a method of thinking that involves evaluating arguments, drawing conclusions, and solving problems based on structured and systematic analysis. It is a critical skill in both academic and professional settings, and it forms the basis of sound decision-making and problem-solving.</p>

          <h2>History of Logical Reasoning</h2>
          <p>The study of logic dates back to ancient philosophers such as Aristotle, who formalized the principles of logical reasoning. Over the centuries, logic has evolved, with contributions from mathematicians and philosophers who expanded its scope and application.</p>

          <h2>Core Concepts in Logic</h2>
          <p>Key concepts in logic include deductive reasoning, inductive reasoning, logical fallacies, and argument structures. Deductive reasoning involves drawing specific conclusions from general premises, while inductive reasoning involves making generalizations based on specific observations.</p>

          <h2>Applications of Logical Reasoning</h2>

          <p>Logical reasoning is used in various fields, including mathematics, computer science, law, and everyday decision-making. It helps in developing algorithms, constructing legal arguments, and making informed choices based on available evidence.</p>

          <h2>The Future of Logical Reasoning</h2>
          <p>The future of logical reasoning involves integrating advanced technologies such as artificial intelligence and machine learning. These technologies can enhance problem-solving capabilities and support more complex logical analyses.</p>

          <h2>Quiz</h2>
          {score === null ? (
            <div>
              <p>Test your logical reasoning skills with the following quiz:</p>
              <div className="quiz">
                <div className="question">
                  <p>1. If all A are B and all B are C, then:</p>
                  <label><input type="radio" name="q1" value="A" onChange={() => handleAnswerChange('answer1', 'A')} /> All A are C</label>
                  <label><input type="radio" name="q1" value="B" onChange={() => handleAnswerChange('answer1', 'B')} /> All B are A</label>
                  <label><input type="radio" name="q1" value="C" onChange={() => handleAnswerChange('answer1', 'C')} /> Some A are C</label>
                  <label><input type="radio" name="q1" value="D" onChange={() => handleAnswerChange('answer1', 'D')} /> Some B are not C</label>
                </div>
                <div className="question">
                  <p>2. Which of the following is a logical fallacy?</p>
                  <label><input type="radio" name="q2" value="A" onChange={() => handleAnswerChange('answer2', 'A')} /> Ad hominem</label>
                  <label><input type="radio" name="q2" value="B" onChange={() => handleAnswerChange('answer2', 'B')} /> Deductive reasoning</label>
                  <label><input type="radio" name="q2" value="C" onChange={() => handleAnswerChange('answer2', 'C')} /> Inductive reasoning</label>
                  <label><input type="radio" name="q2" value="D" onChange={() => handleAnswerChange('answer2', 'D')} /> Valid argument</label>
                </div>
                <div className="question">
                  <p>3. What is the purpose of a syllogism?</p>
                  <label><input type="radio" name="q3" value="A" onChange={() => handleAnswerChange('answer3', 'A')} /> To test a hypothesis</label>
                  <label><input type="radio" name="q3" value="B" onChange={() => handleAnswerChange('answer3', 'B')} /> To construct a logical argument</label>
                  <label><input type="radio" name="q3" value="C" onChange={() => handleAnswerChange('answer3', 'C')} /> To gather empirical evidence</label>
                  <label><input type="radio" name="q3" value="D" onChange={() => handleAnswerChange('answer3', 'D')} /> To identify logical fallacies</label>
                </div>
                <div className="question">
                  <p>4. What is an example of inductive reasoning?</p>
                  <label><input type="radio" name="q4" value="A" onChange={() => handleAnswerChange('answer4', 'A')} /> All birds can fly</label>
                  <label><input type="radio" name="q4" value="B" onChange={() => handleAnswerChange('answer4', 'B')} /> All mammals are warm-blooded</label>
                  <label><input type="radio" name="q4" value="C" onChange={() => handleAnswerChange('answer4', 'C')} /> The sun will rise tomorrow because it has always risen before</label>
                  <label><input type="radio" name="q4" value="D" onChange={() => handleAnswerChange('answer4', 'D')} /> If A is true, then B must be true</label>
                </div>
                <div className="question">
                  <p>5. What does a valid argument ensure?</p>
                  <label><input type="radio" name="q5" value="A" onChange={() => handleAnswerChange('answer5', 'A')} /> True premises</label>
                  <label><input type="radio" name="q5" value="B" onChange={() => handleAnswerChange('answer5', 'B')} /> True conclusion</label>
                  <label><input type="radio" name="q5" value="C" onChange={() => handleAnswerChange('answer5', 'C')} /> The premises lead to the conclusion logically</label>
                  <label><input type="radio" name="q5" value="D" onChange={() => handleAnswerChange('answer5', 'D')} /> The conclusion is supported by evidence</label>
                </div>
                <div className="question">
                  <p>6. What is a tautology?</p>
                  <label><input type="radio" name="q6" value="A" onChange={() => handleAnswerChange('answer6', 'A')} /> A statement that is always true</label>
                  <label><input type="radio" name="q6" value="B" onChange={() => handleAnswerChange('answer6', 'B')} /> A statement that is always false</label>
                  <label><input type="radio" name="q6" value="C" onChange={() => handleAnswerChange('answer6', 'C')} /> A statement that is sometimes true</label>
                  <label><input type="radio" name="q6" value="D" onChange={() => handleAnswerChange('answer6', 'D')} /> A statement that is not logically consistent</label>
                </div>
                <div className="question">
                  <p>7. What is a modus ponens argument?</p>
                  <label><input type="radio" name="q7" value="A" onChange={() => handleAnswerChange('answer7', 'A')} /> If P, then Q; P is true, therefore Q is true</label>
                  <label><input type="radio" name="q7" value="B" onChange={() => handleAnswerChange('answer7', 'B')} /> If P, then Q; Q is true, therefore P is true</label>
                  <label><input type="radio" name="q7" value="C" onChange={() => handleAnswerChange('answer7', 'C')} /> If P, then Q; Not Q is true, therefore not P is true</label>
                  <label><input type="radio" name="q7" value="D" onChange={() => handleAnswerChange('answer7', 'D')} /> If P, then Q; Not P is true, therefore Q is not true</label>
                </div>
                <div className="question">
                  <p>8. What does the principle of non-contradiction state?</p>
                  <label><input type="radio" name="q8" value="A" onChange={() => handleAnswerChange('answer8', 'A')} /> A statement cannot be both true and false at the same time</label>
                  <label><input type="radio" name="q8" value="B" onChange={() => handleAnswerChange('answer8', 'B')} /> A statement can be true and false simultaneously</label>
                  <label><input type="radio" name="q8" value="C" onChange={() => handleAnswerChange('answer8', 'C')} /> A statement must be either true or false</label>
                  <label><input type="radio" name="q8" value="D" onChange={() => handleAnswerChange('answer8', 'D')} /> A statement is true only if it is observed</label>
                </div>
                <div className="question">
                  <p>9. What is a counterexample?</p>
                  <label><input type="radio" name="q9" value="A" onChange={() => handleAnswerChange('answer9', 'A')} /> An example that disproves a general statement</label>
                  <label><input type="radio" name="q9" value="B" onChange={() => handleAnswerChange('answer9', 'B')} /> An example that supports a general statement</label>
                  <label><input type="radio" name="q9" value="C" onChange={() => handleAnswerChange('answer9', 'C')} /> An example that illustrates a concept</label>
                  <label><input type="radio" name="q9" value="D" onChange={() => handleAnswerChange('answer9', 'D')} /> An example that is irrelevant to the topic</label>
                </div>
                <div className="question">
                  <p>10. What does modus tollens involve?</p>
                  <label><input type="radio" name="q10" value="A" onChange={() => handleAnswerChange('answer10', 'A')} /> If P, then Q; Not Q is true, therefore not P is true</label>
                  <label><input type="radio" name="q10" value="B" onChange={() => handleAnswerChange('answer10', 'B')} /> If P, then Q; P is true, therefore Q is true</label>
                  <label><input type="radio" name="q10" value="C" onChange={() => handleAnswerChange('answer10', 'C')} /> If P, then Q; Not P is true, therefore not Q is true</label>
                  <label><input type="radio" name="q10" value="D" onChange={() => handleAnswerChange('answer10', 'D')} /> If P, then Q; Q is true, therefore P is true</label>
                </div>
                <button className="submit-button" onClick={calculateScore}>Submit Quiz</button>
              </div>
            </div>
          ) : (
            <div className="score-display">
              <h2>Your Score: {score}</h2>
              {retake ? (
                <div>
                  <p>You may need to review logical reasoning concepts again. Consider revisiting logic principles and then try the quiz again!</p>
                  <button className="retake-button" onClick={() => setScore(null)}>Retake Quiz</button>
                </div>
              ) : (
                <div>
                  <p>Great job! You have a strong grasp of logical reasoning.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Logic;