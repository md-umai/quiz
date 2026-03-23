import React from 'react'

function Result({score}) {
  return (
    <div>
      <h1 className='text-3xl font-bold mt-8'>Quiz Completed!</h1>
      <p className='text-xl mt-4'>Your final score is: {score}</p>
    </div>
  )
}

export default Result