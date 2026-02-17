import { useState, useEffect, use } from 'react';
import './App.css';
import doroImage from './doro.png';

function App() {
 const secondsTimesMinutes = (60 * 25);
 const [timeLeft, setTimeLeft] = useState(secondsTimesMinutes);
 const [isActive, setActive] = useState(false);
 const [dorosEarned, SetDoroEarned] = useState(0);
 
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
    <div className = "App">
      <img  className= "doro-image"
       src={doroImage}
      alt = "Doro"
      onclick = {clickDoro}
      />
       {isActive && (
        <div className="timer-display">
          {formatTime()}
        </div>
      )}
      
      <div className="doros-earned">
        Doros Earned: {dorosEarned}
      </div>
    </div>
  );
}

export default App;
