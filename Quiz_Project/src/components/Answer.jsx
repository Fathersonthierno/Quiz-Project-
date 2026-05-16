import { useRef } from 'react';
export default function Answer({selectedAnswer, onSelect, answer, answerState}){
     const shuffledAnswers = useRef();

     if(!shuffledAnswers.current){
              shuffledAnswers.current = [...answer];
              shuffledAnswers.current.sort(() => Math.random() - 0.5);
          }
    return  <ul id="answers">
                {shuffledAnswers.current.map(answeringQuestion => {
                    const isSelected = selectedAnswer  === answeringQuestion;
                    let cssClasses= '';
                    if(answerState === 'answered' && isSelected){
                        cssClasses = 'selected';
                    }
                    if((answerState === 'correct' || answerState === 'wrong') && isSelected){
                        cssClasses = answerState; 
                    }

                    return <li key={answeringQuestion} className="answer"><button className={cssClasses} 
                onClick={() => onSelect(answeringQuestion)} disabled={answerState !==''}>{answeringQuestion}</button></li>})}
            </ul>
}