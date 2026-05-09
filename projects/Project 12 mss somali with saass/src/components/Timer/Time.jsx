import React from 'react'
import style from "./timer.module.scss"


const Time = ({days,hours,minutes,seconds}) => {
  return (
    <div>
       <h1>VOTING END IN</h1>
        <div className={style.time}>
            <div className={style.digit_text}>
                <span className={style.digit}>{days < 9 ? "0" + days : days}:</span>
                <span className={style.text}>Days</span>
            </div>
            {/* part two  */}
             <div className={style.digit_text}>
                <span className={style.digit}>{hours < 9 ? "0" + hours : hours}:</span>
                <span className={style.text}>Hours</span>
            </div>
            {/* part three  */}
             <div className={style.digit_text}>
                <span className={style.digit}>{minutes < 9 ? "0" + minutes : minutes}:</span>
                <span className={style.text}>Minutes</span>
            </div>
            {/* part  four  */}
             <div className={style.digit_text}>
                <span className={style.digit}>{seconds < 9 ? "0" + seconds : seconds}:</span>
                <span className={style.text}>Seconds</span>
            </div>
        </div>
    </div>
  )
}

export default Time
