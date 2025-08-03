import React, { useState } from 'react';
import '../Module2/Module2.css';
import uni from '../../assets/uni.gif';
import gal from '../../assets/gal.gif';
import qu from '../../assets/qu.gif';



function Space() {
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
      answer2: 'B',
      answer3: 'C',
      answer4: 'D',
      answer5: 'A',
      answer6: 'C',
      answer7: 'B',
      answer8: 'D',
      answer9: 'A',
      answer10: 'A',
    };

    Object.keys(correctAnswers).forEach(answerKey => {
      if (answers[answerKey] === correctAnswers[answerKey]) {
        newScore += 10; // Adjusted to ensure total score is 100 for 10 questions
      }
    });

    setScore(newScore);
    setRetake(newScore < 40);
  };

  return (
    <div className='body5'>
      <div className="article-page">
        <h1 className="article-title">Exploring the Universe</h1>
        <p className="article-author">by kidslearn.com</p>
        <div className="article-content">
          <img src={uni} alt="Universe" className="article-image" />
          <p>The universe is an incredibly vast and fascinating place, encompassing everything from the tiniest particles to the largest galaxies. Here’s an overview of some key aspects of the universe:</p>
          
          <h2>The Expanding Universe</h2>
          <p>The universe is expanding, and this discovery has revolutionized our understanding of cosmology. The Big Bang theory explains the origin of the universe and its subsequent expansion. Recent observations of distant galaxies and the cosmic microwave background radiation provide strong evidence supporting this theory.</p>
          <p>Scientists use various methods to measure the rate of expansion, known as the Hubble constant. Understanding the expansion helps us estimate the age of the universe and predict its future behavior.</p>

          <h2>Galaxies</h2>
          <img src={gal} alt="Galaxies" className="article-image" />
          <p>Galaxies are massive systems of stars, star clusters, and other celestial objects bound together by gravity. Our galaxy, the Milky Way, is a spiral galaxy with billions of stars, including our Sun.</p>
          <p>Galaxies come in different shapes and sizes: elliptical, spiral, and irregular. Elliptical galaxies are round or oval-shaped, spiral galaxies have a central bulge with spiral arms, and irregular galaxies have no distinct shape.</p>
          <p>Interactions between galaxies, such as collisions and mergers, play a significant role in their evolution and can lead to the formation of new stars and galaxies.</p>

          <h2>Black Holes</h2>
          <p>Black holes are regions of space where the gravitational pull is so strong that not even light can escape. They form from the remnants of massive stars after they collapse, or through the merging of smaller black holes.</p>
          <p>There are different types of black holes: stellar black holes, which form from collapsing stars; supermassive black holes, which exist at the centers of galaxies; and intermediate black holes, which are hypothesized to exist but are harder to detect.</p>
          <p>The study of black holes provides valuable insights into the nature of gravity and the behavior of matter under extreme conditions.</p>

          <h2>Dark Matter and Dark Energy</h2>
          <p>Dark matter and dark energy are mysterious components that make up most of the universe’s mass-energy content. Dark matter does not emit light or energy but exerts gravitational effects on visible matter.</p>
          <p>Dark energy is thought to be responsible for the accelerated expansion of the universe. It accounts for about 70% of the universe's energy density and has profound implications for the future of cosmic expansion.</p>
          <p>Understanding these components is one of the biggest challenges in modern cosmology and requires innovative observational and theoretical approaches.</p>

          <h2>The Observable Universe</h2>
          <p>The observable universe is the portion of the entire universe that we can see or detect. It is limited by the distance that light has traveled since the Big Bang, which is approximately 13.8 billion years.</p>
          <p>The observable universe is not a static entity; it is constantly expanding. The limits of our observable universe are defined by the cosmic horizon, beyond which we cannot receive any information due to the finite speed of light.</p>
          <p>Future observations and advancements in technology may extend our view and provide deeper insights into the nature of the universe.</p>

          <h2>Recent Discoveries and Future Directions</h2>
          <p>Recent discoveries, such as the detection of gravitational waves and the observation of exoplanets, have expanded our knowledge of the universe. These breakthroughs provide new ways to study cosmic phenomena and test theoretical models.</p>
          <p>Future space missions, such as the James Webb Space Telescope, aim to explore the early universe, study the formation of galaxies, and search for signs of life on other planets.</p>
          <p>Continued research and exploration promise to uncover more about the fundamental nature of the universe and our place within it.</p>
          
          <h2>Quiz</h2>
          {score === null ? (
            <div>
              <p>Test your knowledge about the universe with the following quiz:</p>
              <img src={qu} alt="Dark Matter" className="article-imagequiz" />
              <div className="quiz">
                <div className="question">
                  <p>1. What is the primary theory explaining the origin of the universe?</p>
                  <label><input type="radio" name="q1" value="A" onChange={() => handleAnswerChange('answer1', 'A')} /> Big Bang Theory</label>
                  <label><input type="radio" name="q1" value="B" onChange={() => handleAnswerChange('answer1', 'B')} /> Steady State Theory</label>
                  <label><input type="radio" name="q1" value="C" onChange={() => handleAnswerChange('answer1', 'C')} /> Static Universe Theory</label>
                  <label><input type="radio" name="q1" value="D" onChange={() => handleAnswerChange('answer1', 'D')} /> Multiverse Theory</label>
                </div>
                <div className="question">
                  <p>2. Which type of galaxy is the Milky Way?</p>
                  <label><input type="radio" name="q2" value="A" onChange={() => handleAnswerChange('answer2', 'A')} /> Elliptical</label>
                  <label><input type="radio" name="q2" value="B" onChange={() => handleAnswerChange('answer2', 'B')} /> Spiral</label>
                  <label><input type="radio" name="q2" value="C" onChange={() => handleAnswerChange('answer2', 'C')} /> Irregular</label>
                  <label><input type="radio" name="q2" value="D" onChange={() => handleAnswerChange('answer2', 'D')} /> Lenticular</label>
                </div>
                <div className="question">
                  <p>3. What are black holes formed from?</p>
                  <label><input type="radio" name="q3" value="A" onChange={() => handleAnswerChange('answer3', 'A')} /> Supernovae</label>
                  <label><input type="radio" name="q3" value="B" onChange={() => handleAnswerChange('answer3', 'B')} /> Neutron Stars</label>
                  <label><input type="radio" name="q3" value="C" onChange={() => handleAnswerChange('answer3', 'C')} /> Neutron Black Holes</label>
                  <label><input type="radio" name="q3" value="D" onChange={() => handleAnswerChange('answer3', 'D')} /> Red Giants</label>
                </div>
                <div className="question">
                  <p>4. What is dark matter primarily responsible for?</p>
                  <label><input type="radio" name="q4" value="A" onChange={() => handleAnswerChange('answer4', 'A')} /> Light Emission</label>
                  <label><input type="radio" name="q4" value="B" onChange={() => handleAnswerChange('answer4', 'B')} /> Gravitational Effects</label>
                  <label><input type="radio" name="q4" value="C" onChange={() => handleAnswerChange('answer4', 'C')} /> Cosmic Expansion</label>
                  <label><input type="radio" name="q4" value="D" onChange={() => handleAnswerChange('answer4', 'D')} /> Magnetic Fields</label>
                </div>
                <div className="question">
                  <p>5. What does dark energy account for in the universe?</p>
                  <label><input type="radio" name="q5" value="A" onChange={() => handleAnswerChange('answer5', 'A')} /> Cosmic Microwave Background</label>
                  <label><input type="radio" name="q5" value="B" onChange={() => handleAnswerChange('answer5', 'B')} /> Gravitational Waves</label>
                  <label><input type="radio" name="q5" value="C" onChange={() => handleAnswerChange('answer5', 'C')} /> Accelerated Expansion</label>
                  <label><input type="radio" name="q5" value="D" onChange={() => handleAnswerChange('answer5', 'D')} /> Stellar Light</label>
                </div>
                <div className="question">
                  <p>6. What is the James Webb Space Telescope designed to study?</p>
                  <label><input type="radio" name="q6" value="A" onChange={() => handleAnswerChange('answer6', 'A')} /> Solar System</label>
                  <label><input type="radio" name="q6" value="B" onChange={() => handleAnswerChange('answer6', 'B')} /> Galactic Core</label>
                  <label><input type="radio" name="q6" value="C" onChange={() => handleAnswerChange('answer6', 'C')} /> Early Universe</label>
                  <label><input type="radio" name="q6" value="D" onChange={() => handleAnswerChange('answer6', 'D')} /> Exoplanet Atmospheres</label>
                </div>
                <div className="question">
                  <p>7. What is the observable universe limited by?</p>
                  <label><input type="radio" name="q7" value="A" onChange={() => handleAnswerChange('answer7', 'A')} /> Cosmic Horizon</label>
                  <label><input type="radio" name="q7" value="B" onChange={() => handleAnswerChange('answer7', 'B')} /> Light Speed</label>
                  <label><input type="radio" name="q7" value="C" onChange={() => handleAnswerChange('answer7', 'C')} /> Expanding Space</label>
                  <label><input type="radio" name="q7" value="D" onChange={() => handleAnswerChange('answer7', 'D')} /> Gravitational Pull</label>
                </div>
                <div className="question">
                  <p>8. Which theory explains the accelerated expansion of the universe?</p>
                  <label><input type="radio" name="q8" value="A" onChange={() => handleAnswerChange('answer8', 'A')} /> Inflation Theory</label>
                  <label><input type="radio" name="q8" value="B" onChange={() => handleAnswerChange('answer8', 'B')} /> Dark Matter Theory</label>
                  <label><input type="radio" name="q8" value="C" onChange={() => handleAnswerChange('answer8', 'C')} /> Big Bang Theory</label>
                  <label><input type="radio" name="q8" value="D" onChange={() => handleAnswerChange('answer8', 'D')} /> Dark Energy Theory</label>
                </div>
                <div className="question">
                  <p>9. What phenomenon allows us to detect exoplanets?</p>
                  <label><input type="radio" name="q9" value="A" onChange={() => handleAnswerChange('answer9', 'A')} /> Transits</label>
                  <label><input type="radio" name="q9" value="B" onChange={() => handleAnswerChange('answer9', 'B')} /> Gravitational Lensing</label>
                  <label><input type="radio" name="q9" value="C" onChange={() => handleAnswerChange('answer9', 'C')} /> Radio Signals</label>
                  <label><input type="radio" name="q9" value="D" onChange={() => handleAnswerChange('answer9', 'D')} /> Optical Scattering</label>
                </div>
                <div className="question">
                  <p>10. What is the primary purpose of studying cosmic microwave background radiation?</p>
                  <label><input type="radio" name="q10" value="A" onChange={() => handleAnswerChange('answer10', 'A')} /> Understand Early Universe</label>
                  <label><input type="radio" name="q10" value="B" onChange={() => handleAnswerChange('answer10', 'B')} /> Map Galactic Structures</label>
                  <label><input type="radio" name="q10" value="C" onChange={() => handleAnswerChange('answer10', 'C')} /> Track Stellar Evolution</label>
                  <label><input type="radio" name="q10" value="D" onChange={() => handleAnswerChange('answer10', 'D')} /> Analyze Black Holes</label>
                </div>
                <button onClick={calculateScore}>Submit Quiz</button>
              </div>
            </div>
          ) : (
            <div>
              <h2>Your Score: {score}</h2>
              {retake ? (
                <p>Score below 40! Please retake the quiz.</p>
              ) : (
                <p>Congratulations! You scored above 40.</p>
              )}
              <button onClick={() => setScore(null)}>Retake Quiz</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Space;
