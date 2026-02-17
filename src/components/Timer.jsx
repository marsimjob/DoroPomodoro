import { useState, useEffect } from 'react';
import doroImage from './doro.png';
import EarnedHolder from './EarnedHolder';

export default function Timer({ workTime, breakTime, setTimeLeft, timeLeft, setActive, isActive, addDoro, dorosEarned}) {

 const [isOnBreak, setIsOnBreak] = useState(false);
	const restOrSet = isOnBreak ? "Break!": "Work!";
 useEffect(() => {
    if (!isActive) {
        setTimeLeft(workTime);
    }
}, [workTime]);
    function resetTimer(newTime) {
		setTimeLeft(newTime);
    }

    useEffect(() => {
        let interval = null;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            if (!isOnBreak) {
                addDoro(doros => doros + 1);
                resetTimer(breakTime);
                setIsOnBreak(true);
            }
            else {
                resetTimer(workTime);
                setIsOnBreak(false);
                setActive(false);
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);
  function clickDoro()
  {
    setActive(!isActive);
  }


function formatTime() {
  // Removes any decimal by rounding it down
  const minutes = Math.floor(timeLeft / 60);
  
  /* Using modulo to get the leftover of time left to seconds 
     EXAMPLE: 
     95 % 60 gives me 1 minute (60 seconds) and 35 seconds left
     139 % 60 would give 2 minutes (120 seconds) and 19 seconds left */
  const seconds = timeLeft % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

    return (
      <>
      <img  className= "doro-image"
       src={doroImage}
      alt = "Doro"
      onClick = {clickDoro}
      />
       {isActive && (
                <>
                    <div className="timer-display">{formatTime()}</div>
                    <div><h2>{restOrSet}</h2></div>
                </>
            )}
			<EarnedHolder dorosEarned={dorosEarned} />
      </>
  );
}