import activeEarned from './EarnedDoroActive.png';
import deactiveEarned from './EarnedDoroDeActive.png';
export default function EarnedHolder({ dorosEarned }) {
    return (
        <div className="earned-card">
            <div className="earned-header">
                <h1>Doros Earned</h1>
            </div>
            <div className="earned-body">
                <img className="earned-doro" src={dorosEarned >= 1 ? activeEarned : deactiveEarned} alt="Earned Doro" />
                <img className="earned-doro" src={dorosEarned >= 2 ? activeEarned : deactiveEarned} alt="Earned Doro" />
                <img className="earned-doro" src={dorosEarned >= 3 ? activeEarned : deactiveEarned} alt="Earned Doro" />
                <img className="earned-doro" src={dorosEarned >= 4 ? activeEarned : deactiveEarned} alt="Earned Doro" />
                <img className="earned-doro" src={dorosEarned >= 5 ? activeEarned : deactiveEarned} alt="Earned Doro" />
            </div>
        </div>
    );
}
