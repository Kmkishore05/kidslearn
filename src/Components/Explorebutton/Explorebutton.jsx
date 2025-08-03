import React from "react";
import { useNavigate } from "react-router-dom";  
import "../Explorebutton/Explorebutton.css";
import todo from "../../assets/todo.png";
import know from "../../assets/know.png";
import bot from "../../assets/bot.png";
import stat from "../../assets/stat.png";

const Explorebutton = () => {
  const navigate = useNavigate(); 

  const navigateTotodo = () => {
    navigate("/todo");
  }

  const navigateToBot = () => {
    navigate("/bot"); 
  }

  const navigateToQuiz = () => {
    navigate("/Stat");  
  }

  const navigateToAllmod = () => {
    navigate("/allmod"); 
  }

  return (
    <div className="container3">
      <div className="image-button" onClick={navigateTotodo}>
        <img src={todo} alt="Todo List" />
        <p>Todo List</p>
      </div>
      <div className="image-button" onClick={navigateToQuiz}>
        <img src={stat} alt="Quiz" />
        <p>Statitics</p>
      </div>
      <div className="image-button" onClick={navigateToAllmod}>
        <img src={know} alt="Designer.io"/>
        <p>Modules</p>
      </div>
      <div className="image-button" onClick={navigateToBot}>
        <img src={bot} alt="Chat with Brainbox" />
        <p>Chat with Brainbox</p>
      </div>
    </div>
  );
};

export default Explorebutton;
