import React from 'react'

const Login = () => {
  return (
    <div>
        <div className='w-full mt-[40px] h-[430px] overflow-hidden relative lg:mb-[80px]'>
                <div className='absolute top-0 right-0  w-full h-full opacity-30 bg-black'>
                    
                </div>
                <div className='pt-32 pl-64 absolute top-0 right-0 w-full h-full'>
                    <h1 className='text-[50px] font-semibold text-white '>Dashboard</h1>
                    <p className='w-[370px] mt-5 bg-white py-2  text-slate-500 text-2xl text-center'>   Hirkaab Academy   &gt; Dashboard   </p>
                </div>
                <img src="/coverimage.jpg" alt="" className='-mt-96'/>
          </div>

          {/* start login  */}

         <div className="flex justify-center items-center h-screen ">
            <div className='shadow-medium flex justify-center  flex-col mb-[200px] w-[500px] bg-white shadow-lg p-10 rounded'>
              <h1 className="text-2xl font-semibold mb-4">Hi, Welcome back!</h1>
              <input type="text" placeholder="UserName  or Email Address" className="w-full mb-3 px-4 py-2   mb-[30px]  border border-gray-300 rounded-md focus:outline-none"/>
             <input type="text" placeholder="Password"  className="w-full px-4 py-2 border border-gray-300   mb-[30px] rounded-md focus:outline-none"/>
              {/* checkbox */}
            <div className='flex items-center  justify-between mb-5'>
                <div class="flex items-center gap-2 mt-7">
               <input type="checkbox" id="input-1" className="check-input"/>
                <label htmlFor='input-1'  className="checkbox">
               <svg viewBox="0 0 22 16" fill="none">
                <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
                </svg>

            </label>
            <label htmlFor='input-1' className='catagory cursor-pointer'>Keep me signed in</label>
           </div>
           <div className='mt-7'>Forget Password?</div>
            </div>
            <button className='bg-[#00cd8e] text-white w-full mt-5 py-2 rounded-[5px]'>Sign In</button>
            <div >
              <div className='text-center mt-4'>
                <p>Dont't have an acount? <span className='text-[#00cd8e] cursor-pointer'>Register Now</span></p>
              </div>
            </div>
            </div>
        </div>

    </div>
  )
}

export default Login
