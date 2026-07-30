import React from 'react';
import Answer from './Answer';

export const Questions = ({
    question = {},
    selectedAnswers = {},
    onAnswerSelect,
    handleQuestionsClick,
    handlePreviousQuestion,
    showPreviousButton = false
}) => {
    return (
        <div>
            <div key={question.question}>
                <h2>{question.question}</h2>

                {question?.answers?.map((answer, index) => (
                    <Answer
                        key={`${question.question}-${index}`}
                        answer={answer}
                        isSelected={selectedAnswers[question.question]?.selectedIndex === index}
                        onSelect={() => onAnswerSelect(question, index)}
                        groupName={question.question}
                    />
                ))}

                {showPreviousButton && (
                    <button type="button" onClick={handlePreviousQuestion} style={{ marginRight: '8px' }}>
                        Previous
                    </button>
                )}

                <button type="button" onClick={handleQuestionsClick}>Next</button>
            </div>
        </div>
    );
};

export default Questions;