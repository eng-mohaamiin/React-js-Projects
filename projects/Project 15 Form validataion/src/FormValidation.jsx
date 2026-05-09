import React from 'react'
import { useForm } from "react-hook-form"


const FormValidation = () => {
    // handlesubmit inputka qimihiisa oo idil ayuu kuu hayaa oo formka la submimt gareyay 
    // ka dib wuxuu u basayaa onsubmit as parameter data ugala baxaayo
    // register shaqadiisa waa in uu inputka qiimmaha ka qaado
      const { register, handleSubmit, formState: { errors } } = useForm();

      let onSubmit = (data) =>{
        console.log("this is data", data)
      }

  return (
    <div>
          <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
      
      onSubmit={handleSubmit(onSubmit)}
       
       className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Contact Us</h2>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Full Name</label>
          <input
          {...register("name", {required: true})}
            type="text"
            placeholder="Enter your full name"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
           {errors.name &&<p className='pt-2 text-orange-500'>This feild is required</p>}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Email Address</label>
          <input
          {...register("email" , {required: true})}
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email &&<p className='pt-2 text-orange-500'>This feild is required</p>}
        </div>

        {/* Message */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Message</label>
          <textarea
          {...register("message" , {required: true})}
            rows="4"
            placeholder="Your message"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
           {errors.message &&<p className='pt-2 text-orange-500'>This feild is required</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Send Message
        </button>
      </form>
    </div>

    </div>
  )
}

export default FormValidation
