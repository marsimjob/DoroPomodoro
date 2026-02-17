export default function Settings({ workTime, breakTime, setWorkTime, setBreakTime, resetDoros }) {
	function handleWorkTimeChange(event) {
		const value = Math.max(1, Number(event.target.value));
		event.target.value = value;
		setWorkTime(value * 60);
	}


	function handleBreakTimeChange(event) {
		const value = Math.max(1, Number(event.target.value));
		event.target.value = value;
		setBreakTime(value * 60);
	}

	return (
		/* We need a way to change time for timer and break time
			 We need a way to change the number of doros needed to earn a break */

		<div className="settings-card">
			<header className="settings-header">
				<h1>Settings</h1>
			</header>

			<div className="settings-body">
				<div className="setting-item">
					<label htmlFor="work-time">Work Time (minutes)</label>
					<input
						type="number"
						id="work-time"
						name="work-time"
						value={workTime / 60}
						onChange={handleWorkTimeChange}
						min="1"
						max="120"
					/>
				</div>

				<div className="setting-item">
					<label htmlFor="break-time">Break Time (minutes)</label>
					<input
						type="number"
						id="break-time"
						name="break-time"
						value={breakTime / 60}
						onChange={handleBreakTimeChange}
						min="1"
						max="60"
					/>
				</div>
				<button className="reset-button" onClick={resetDoros}>Reset Doros Earned</button>
			</div>
		</div>
	);
}