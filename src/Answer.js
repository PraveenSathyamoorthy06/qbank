import React from 'react';

const Answer = ({ answer, isSelected, onSelect, groupName }) => {
    return (
        <label
            style={{
                display: 'block',
                cursor: 'pointer',
                fontWeight: isSelected ? 'bold' : 'normal',
                marginBottom: '8px'
            }}
        >
            <input type="radio" name={groupName} checked={isSelected} onChange={onSelect} />
            <span style={{ marginLeft: '8px' }}>{answer}</span>
        </label>
    );
};

export default Answer;
