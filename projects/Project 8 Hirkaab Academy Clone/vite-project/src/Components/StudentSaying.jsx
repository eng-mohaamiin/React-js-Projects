import React from 'react'
import studentinfo from "../../../Content/studentInfo.json"

const StudentSaying = () => {
  return (
    <div>
      {/* start student info  */}
      <h1 className='text-center font-bold text-5xl mb-20  text-[#002840]' >Student  Saying</h1>
      <div className='flex gap-10 mb-20 mx-[15%] '>
        
        {studentinfo.map((info,index)=>(
          <div key={index}>
              <p className='text-gray-500'>{info.Quote}</p>
              <div className='flex items-center gap-4'>
                <img src={info.image}alt="" className='w-12'/>
                <span>{info.name}</span>
           </div>
        </div>
        ))}
        
        
      </div>
    </div>
  )
}

export default StudentSaying
