import { useEffect, useRef } from "react";
import quizCompleteImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions"

export default function QuizSummary({userAnswer}){
    /*const skippedAnswer = useRef();
    const correctAnswer = useRef();
    const wrongAnswer = useRef();*/

        const skippedAnswer = userAnswer.filter(answer => answer === null);
        const correctAnswer = userAnswer.filter((correct, index) => correct === QUESTIONS[index].answers[0]);
        console.log(correctAnswer);
        const wrongAnswer = userAnswer.filter((wrong, index) => (wrong !== null && wrong !== QUESTIONS[index].answers[0]));

        const skippedAnswerLength = skippedAnswer.length;
        const correctAnswerLength = correctAnswer.length;
        const wrongAnswerLength = wrongAnswer.length;
        
        const totalResponse = userAnswer.length;
        const correctPercentage = Math.round((correctAnswerLength/totalResponse) * 100);
        const skippedPercentage = Math.round((skippedAnswerLength/totalResponse) * 100);
        const wrongPercentage = Math.round(100 - correctPercentage - skippedPercentage);

        

        return (
        <>
        <div id="summary">
            <img src={quizCompleteImg} alt="quiz complete logo" />
            <h2>QUIZ COMPLETE</h2>
            <div id="summary-stats">
            <p className="number">
                <span>{skippedPercentage}%</span>
                <span className="text">Skipped</span>
            </p>
            <p>
                <span className="number">{correctPercentage}%</span>
                <span className="text">Answered correctly</span>
            </p>
            <p>
                <span className="number">{wrongPercentage}%</span>
                <span className="text">Answered incorrectly</span>
            </p> 
        </div>
        <ol>
                {userAnswer.map((answers, index) => {
                    let resultStyle = 'user-answer';
                    if(answers === QUESTIONS[index].answers[0]){
                        resultStyle += ' correct';
                    }else if (answers === null) {
                        resultStyle += ' skipped';
                    }else{
                        resultStyle += ' wrong';
                    }
                return <li key={index}>
                    <h3>{index + 1}</h3>
                    <p className="question">{QUESTIONS[index].text}</p>
                    <p className={resultStyle}>{answers ?? 'skipped'}</p>
                </li>
            })}

            </ol> 
        </div>
        </>
    )
}