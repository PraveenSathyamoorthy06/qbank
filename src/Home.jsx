import React, { useState, useEffect } from 'react';
import { Questions } from './Questions';

export const Home = () => {
    const [questions, setQuestions] = useState([]);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [questionsClicked, setQuestionsClicked] = useState(0);
    const [showAnswers, setShowAnswers] = useState(false);

    const handleAnswerClick = (question, answerIndex) => {
        setSelectedAnswers((prevAnswers) => ({
            ...prevAnswers,
            [question.question]: {
                selectedIndex: answerIndex,
                isCorrect: answerIndex === question.correctAnswer
            }
        }));
    };

    const handleQuestionsClick = () => {
        if (questionsClicked < questions.length - 1) {
            setQuestionsClicked((prevIndex) => prevIndex + 1);
        } else {
            setShowAnswers(true);
        }
    };

    const handlePreviousQuestion = () => {
        if (questionsClicked > 0) {
            setQuestionsClicked((prevIndex) => prevIndex - 1);
            setShowAnswers(false);
        }
    };

    useEffect(() => {
        setQuestions([
            {
                question: 'Which of the following is a built-in React hook?',
                answers: ['useState', 'useFetch', 'useLocalStorage', 'useTimeout'],
                correctAnswer: 0
            },
            {
                question: 'What is the correct order of these lifecycle phases?',
                answers: ['unmount, update, mount', 'mount, update, unmount', 'update, mount, unmount', 'mount, unmount, update'],
                correctAnswer: 1
            },
            {
                question: 'What is reconciliation?',
                answers: [
                    'The process of converting the virtual DOM to DOM nodes.',
                    'The process of combining two virtual DOM trees into one.',
                    'The algorithm used by React to determine which state updates to batch together.',
                    'The algorithm used by React to determine which elements changed between renders.'
                ],
                correctAnswer: 3
            }
        ]);// Set the first question as the default clicked question
    }, []);

    return (
        <div>
            <h1>Home</h1>
            {
                showAnswers ?
 <div>
                <h3>Your answers</h3>
                <ul>
                    {questions.map((question) => {
                        const answerState = selectedAnswers[question.question];
                        const selectedAnswer = answerState?.selectedIndex;
                        const isCorrect = answerState?.isCorrect;

                        return (
                            <li key={question.question}>
                                <strong>{question.question}</strong>
                                <div>
                                    {selectedAnswer !== undefined ? (
                                        <>
                                            <span>{question.answers[selectedAnswer] || 'Not answered'}</span>
                                            <span style={{ color: isCorrect ? 'green' : 'red', marginLeft: '8px', fontWeight: 'bold' }}>
                                                {isCorrect ? '✓' : '✗'}
                                            </span>
                                        </>
                                    ) : (
                                        <span>Not answered</span>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
            :
                <Questions
                question={questions.length > 0 ? questions[questionsClicked] : {}}
                selectedAnswers={selectedAnswers}
                onAnswerSelect={handleAnswerClick}
                handleQuestionsClick={handleQuestionsClick}
                handlePreviousQuestion={handlePreviousQuestion}
                showPreviousButton={questionsClicked > 0}
            />
}

           
        </div>
    );
};
