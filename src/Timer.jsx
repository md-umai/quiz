import React, { use, useEffect } from 'react'
import { useState } from 'react'
function Timer({setIsOver}) {

    const [time, setTime] = useState(20);
    const [displayTime, setDisplayTime] = useState("");

    useEffect(() => {
        let interval = setInterval(() =>{
            setTime((prev) => {
                if(prev === 0){
                    clearInterval(interval);
                    
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        // return () => clearInterval(interval);
    }, [])

    useEffect(() => {
        if(time === 0) {
            setIsOver(true);
        }
        let formatTime = (`${(Math.floor(time / 60)).toString().padStart(2, '0')}:${(time % 60).toString().padStart(2, '0')}`);
        setDisplayTime(formatTime);
    }, [time])

  return (
    <div>Time Left: {displayTime}</div>
  )
}

export default Timer