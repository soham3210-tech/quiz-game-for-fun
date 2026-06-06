import { useState } from 'react'

import './App.css'
import data from './data.json'

import Question from './Question.jsx'
import Result from './Result.jsx'
function App() {
  const [currentQuestion, setcurrentQuestion] = useState(0);
  const [userAnswers, setuserAnswers] = useState([]);


  const handleNextQuestion = (isCorrect) => {
    setcurrentQuestion(currentQuestion + 1);
    setuserAnswers([...userAnswers, isCorrect])

  }
  const retry = () => {
    setcurrentQuestion(0);
  }




  return (





    <div className='App'>

      <h1>Quiz App</h1>
      {currentQuestion < data.length && (<Question Question={data[currentQuestion]} answerclick={handleNextQuestion} />)}

      {
        currentQuestion === data.length &&
        (<Result

          userAnswers={userAnswers}
          retry={retry}
          data={data}

        />)

      }

    </div>
  )
}

export default App
