import React from 'react'

const FooterLink = ({data}) => {
  return (
    <div className='mx-4 my-2 flex flex-col'>
      {data.map((info,index)=>(
        <a className='my-1 text-sm text-[#6c6c6c]' key={index} href="">{info}</a>
      ))}
    </div>
  )
}

export default FooterLink
