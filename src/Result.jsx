import React from 'react'

const Result = () => {
    const correctAnswers = userAnswers.filter((answer) => answer).length;

    return (



        <div>
            <p>you answer {correctAnswers} question out of 10 question</p>
            <button>click here to retry </button>
            <h3 className='resultanswer'>Q1. what is the capital city of nepal</h3>
        </div>
    )
}

export default Result
