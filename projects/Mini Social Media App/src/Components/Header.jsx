import React, { useContext } from 'react'
import { UserContext } from '../App'

const Header = ({ setUser}) => {

  const currentUser = useContext(UserContext)

  return (
    <div>
      Welcome {currentUser}
      <button onClick={()=> setUser("")}>LogOut</button>
    </div>
  )
} 

export default Header
