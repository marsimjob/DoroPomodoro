import './App.css';
import { useState } from 'react';
import Timer from './components/Timer';
import Settings from './components/Settings';

function App() {
    const [workTime, setWorkTime] = useState(60 * 25);
    const [breakTime, setBreakTime] = useState(60 * 5);
    const [timeLeft, setTimeLeft] = useState(workTime);
    const [isActive, setActive] = useState(false);
    const [dorosEarned, setDorosEarned] = useState(0);
    const [showSettings, setShowSettings] = useState(false);

    function addDoro() {
        setDorosEarned(prev => (prev + 1) > 5 ? 0 : prev + 1);
    }

    function resetDoros() {
        setDorosEarned(0);
    }

    return (
        <div className="App">
            <header className="app-header">
                <h1>DoroPomodoro</h1>
            </header>
            <div className="app-frame">
                <Timer
                    workTime={workTime}
                    breakTime={breakTime}
                    setTimeLeft={setTimeLeft}
                    timeLeft={timeLeft}
                    setActive={setActive}
                    isActive={isActive}
                    addDoro={addDoro}
                    dorosEarned={dorosEarned}
                />
                {!isActive && (
                    <button
                        className="settings-toggle-button"
                        onClick={() => setShowSettings(!showSettings)}
                    >
                        {showSettings ? 'Hide Settings' : 'Settings'}
                    </button>
                )}
                {!isActive && showSettings && (
                    <Settings
                        workTime={workTime}
                        breakTime={breakTime}
                        setWorkTime={setWorkTime}
                        setBreakTime={setBreakTime}
                        resetDoros={resetDoros}
                    />
                )}
            </div>
        </div>
    );
}
export default App;