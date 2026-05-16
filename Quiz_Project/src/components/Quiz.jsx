import { useCallback, useState } from "react";
import QUESTIONS from "../questions.js"
import Questions from "./Questions.jsx";
import QuizSummary from "./QUIZSUMMARY.JSX";

function Quiz(){
    
     const [userAnswer, setUserAnswer]= useState([]);
     console.log(userAnswer);
     let activeQuestionIndex = userAnswer.length;
     const quizComplete = activeQuestionIndex === QUESTIONS.length;

     const handleAnswerSelected = useCallback(function handleAnswerSelected(selectedAnswer){
        setUserAnswer((prevAnsWer) => {
            return [...prevAnsWer, selectedAnswer];
        })
    }
,[])
    const skipQuestions = useCallback(() => handleAnswerSelected(null),[handleAnswerSelected])

    if (quizComplete){
        return <QuizSummary userAnswer={userAnswer}/>
     }

    return <div id="quiz">
        <div id="question">
            <Questions
             key={activeQuestionIndex}
             questionIndex={activeQuestionIndex}  
             onSkipAnswer={skipQuestions} 
             onSelect={handleAnswerSelected}/>
        </div>
</div>
}
export default Quiz;