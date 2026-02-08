import React from 'react';
import { useState } from "react";
import './QuizApp.css'

function QuizApp(){
   
       const questions =
        [
            {
                questionsText: 'what is the capital of France?',
                answerOptions: [
                    {answerText: 'New Yourk' , isCorrect: false},
                    {answerText: 'Lodndon' , isCorrect: false},
                    {answerText: 'Paris' , isCorrect: true},
                    {answerText: 'Dublin' , isCorrect: false},
                ]
            },
            {
                questionsText: 'what is the capital of Afganistan?',
                answerOptions: [
                    {answerText: 'kabul' , isCorrect: false},
                    {answerText: 'harat' , isCorrect: false},
                    {answerText: 'kandhar' , isCorrect: true},
                    {answerText: 'mazar' , isCorrect: false},
                ]
            },
            {
                questionsText: 'what is the capital of Iran?',
                answerOptions: [
                    {answerText: 'New Yourk' , isCorrect: false},
                    {answerText: 'Tehran' , isCorrect: false},
                    {answerText: 'mashhad' , isCorrect: true},
                    {answerText: 'Dublin' , isCorrect: false},
                ]
            },{
                questionsText: 'what is the capital of Pkistan?',
                answerOptions: [
                    {answerText: 'Lahore' , isCorrect: false},
                    {answerText: 'Eslam Abad' , isCorrect: false},
                    {answerText: 'Paris' , isCorrect: true},
                    {answerText: 'Dublin' , isCorrect: false},
                ],
                showScor: false,
                score:0
            }
            
        ]


         const [currentQuestion, setCurrentQuestion] = useState(0);
         const [score, setScore] = useState(0);

          function clickHandaler(isCorrect){
             if(isCorrect){
               setScore(perv => perv+1)
             }
              setCurrentQuestion(prev => prev + 1);
         }
    
    return(
        <div className="page">
            <div className="quiz-card">

                {currentQuestion < questions.length ? (
                    <>
                        <h4 className="progress">
                            Question {currentQuestion + 1} / {questions.length}
                        </h4>

                        <h2 className="question">
                            {questions[currentQuestion].questionsText}
                        </h2>

                        <div className="options">
                            {questions[currentQuestion].answerOptions.map((option, index) => (
                                <button
                                    key={index}
                                    className="option"
                                    onClick={() => clickHandaler(option.isCorrect)}
                                >
                                    {option.answerText}
                                </button>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="score-section">
                        <h2>🎉 Quiz Finished!</h2>
                        <p>Your Score: {score} / {questions.length}</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default QuizApp;  