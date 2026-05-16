import QuestionTimer from "./QuestionTimer";
import Answer from "./Answer";
import { useState } from "react";
import QUESTIONS from '../questions'
export default function Questions({onSkipAnswer, 
    onSelect, questionIndex }){

        const [answer, setAnswer] = useState({
            selectedAnswer: '',
            isCorrect: null
        })

        let timer = 10000;

        if(answer.selectedAnswer){
            timer = 1000;
        }
        if(answer.isCorrect !== null){
            timer = 2000;
        }

        function handleAnswerSelected(answer){
            setAnswer({
                    selectedAnswer: answer,
                    isCorrect: null
            }
            )

            setTimeout(() =>{
                setAnswer({
                        selectedAnswer: answer,
                        isCorrect: QUESTIONS[questionIndex].answers[0] === answer
                    }
                )
                setTimeout(() =>{
                    onSelect(answer)
                },2000)

            }, 1000)
        }

        let answerState = '';

        if(answer.selectedAnswer && answer.isCorrect !== null){
            answerState = answer.isCorrect ? 'correct' : 'wrong';
        }else if (answer.selectedAnswer){
            answerState = 'answered';
        }
        

    return (
        <>
        <QuestionTimer
            key={timer}
            timeOut={timer}
            progressStyle={answerState}
            onTimeOut={answer.selectedAnswer === '' ? onSkipAnswer : null} />
            <h2>{QUESTIONS[questionIndex].text}</h2>
            <Answer answer={QUESTIONS[questionIndex].answers}
             selectedAnswer={answer.selectedAnswer} 
             onSelect={handleAnswerSelected}
             answerState={answerState}/>
             
    </>
    )
}