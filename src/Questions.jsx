import React from 'react'

import question from './question.json'
import { useState } from 'react'
    
const Questions = ({setIsOver, setScore}) => {

    const [currentQuestion, setCurrentQuestion] = useState(0)
   

    const handleAnswer = (option) => {
        if(option === question[currentQuestion].answer) {
            setScore(prev => prev + 1)
        }
        if(currentQuestion <question.length - 1) {
            
            setCurrentQuestion(prev => prev + 1)
            
        } else {
            setIsOver(true)
        }
    }

  return (
    <div>
      <h2 className="mt-8 mb-4">{question[currentQuestion].question}</h2>
      <div className='flex flex-col gap-3'>
        {
          question[currentQuestion].options.map((option, index) => {
            return <button key={index} onClick={() => handleAnswer(option)}>{option}</button>
          })
        }
      </div>
      
    </div>
  )
}

export default Questions