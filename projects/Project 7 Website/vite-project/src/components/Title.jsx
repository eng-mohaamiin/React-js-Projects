import React, { useEffect } from 'react'

const Title = ({title}) => {
    useEffect(()=>{
        document.title = title
    },[location,title])
  return (

    <div>
      
    </div>
  )
}

export default Title
