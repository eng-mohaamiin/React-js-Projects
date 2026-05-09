import React from 'react';
import style from "./timer.module.scss";
import Countdown from 'react-countdown';
import Time from './Time';

const Timer = () => {
	const Completion = () => <span>Codeynta Way Dhamaatay</span>;

	const renderer = ({ days, hours, minutes, seconds, completed }) => {
		if (completed) {
			return <Completion />;
		} else {
			return (
				<Time days={days} hours={hours} minutes={minutes} seconds={seconds} />
			);
		}
	};

	return (
		<div className={style.countdown}>

				{/* 1000 millesecond wuxuu u dhigmayaa 1 second
				60,000 millesecond wuxuu u dhigmayaa 1 minute
				3,600,000 millesecond wuxuu u dhigmayaa 1 hour
				86,400,000 millesecond wuxuu u dhigmayaa 1 day */}

			<Countdown
				date={Date.now() + 6000000} // 2 maalmood oo countdown ah
				renderer={renderer}
			/>
		</div>
	);
};

export default Timer;
