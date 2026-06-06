

import React from 'react'

const Question = ({ Question, answerclick }) => {
  return (
    <div className='question'>
      <h2>{Question.question}</h2>
      <ul className='options'>


        {Question.answerOptions.map((option) => {
          return (
            <li key={option.text}>
              <button onClick={() => answerclick(option.isCorrect)} > {option.text}</button>

            </li>)
        })
        }
      </ul>





    </div>
  )
}

export default Question
