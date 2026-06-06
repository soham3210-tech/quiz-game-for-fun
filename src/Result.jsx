import React from 'react'

const Result = ({ userAnswers, retry, data }) => {
    const correctAnswers = userAnswers.filter((answer) => answer).length;

    return (



        <div className='results'>
            <p>you answer {correctAnswers} question out of 10 question</p>
            <button onClick={retry}>click here to retry </button>




            {data.map((item, index) => {
                return (<li key={index} data-correct={userAnswers[index]} className='incorrectcolor'>
                    Q{index + 1}. {item.question}
                    <b>
                        {userAnswers[index]
                            ? ""
                            : `- ${item.answerOptions.find((ans) => ans.isCorrect).text
                            }`}
                    </b>
                </li>
                );
            })}
        </div>
    )
}

export default Result
