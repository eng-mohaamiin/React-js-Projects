import React from 'react'
import style from "./header.module.scss"

const Header = () => {
  return (
    <div>
      <>
      <header className={style.header}>
        <ul>
            <li className={style.logo}>MissSomalia</li>
            <li className={style.logo}>All Competitiros</li>
        </ul>
      </header>
      </>
    </div>
  )
}

export default Header
