
import './App.css'
import Timer from './Timer'
import Questions from './Questions'
import Result from './Result'
import { useState } from 'react'
function App() {
  
  const [isOver, setIsOver] =useState(false)
   const [score, setScore] = useState(0)
  return (
    <>
      <Timer setIsOver={setIsOver} />
      {isOver ? (<Result score={score}/>) :(<Questions setIsOver={setIsOver} setScore={setScore}/>)}
      
    </>
  )
}

export default App
