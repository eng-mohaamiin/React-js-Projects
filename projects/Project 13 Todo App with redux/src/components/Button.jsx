import React from 'react'
import styles from "../styles/Modules/button.module.scss"
import {getClasses} from "../utils/getClasses"
import appheader from "../styles/Modules/app.module.scss"
import { useState } from 'react'
const Button = ({modalOpen,setModuleOpen}) => {
  return (
    <>
    <div className={appheader.appHeader}>
    <button className={styles.primary} onClick={()=> setModuleOpen(true)}>Add Task</button>
      
    </div>
    </>
  )
}

export default Button
