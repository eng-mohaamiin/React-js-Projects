import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {useForm} from "react-hook-form"
import { auth } from '../Lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { toast } from 'react-toastify';


const Login = () => {
  let navigate = useNavigate()
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  let onSubmit =  async (data) =>{
    try{
            let {email,password} = data;
            let userCredentials = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );
             toast.success("Succeccfully");
             setTimeout(() => {
              navigate("/browse")
             }, 4000);
        }
        catch(error){
            console.log(error)
            // alert(error)
            //  toast.error(error);
               toast.error(error.message);

        }
  }



  return (
    
    <>
      <div className="relative  flex  h-screen w-screen flex-col md:items-center md:justify-center">
        <img src="./images/misc/home.jpeg" alt="" className="absolute h-screen w-full object-cover -z-10 !hidden opacity-60 sm:!inline" />
        <Link to="/">
        <img className="absolute top-0 left-2 w-32 md:w-32 object-contain  mx-8" src="./images/logo/mainlogo.svg " alt=""/>
        </Link>
        {/* form  */}
            <form 
            onSubmit={handleSubmit(onSubmit)}

             className="relative mt-24 space-y-8 rounded bg-black/70 py-10 px-6 md:mt-0 md:max-w-md md:px-14" >
                <h1 className="text-white text-4xl font-semibold my-6">Sign In</h1>
                <label className="inline-block w-full">
                    <input {...register("email",{required: true})} type="email" placeholder="email" className="form-control"  />
                   {errors.email && <p className="pt-2 text-sm text-orange-500">Please enter valid email</p>}
                </label>
                <label className="inline-block w-full">
                    <input {...register("password" ,{required: true})} type="password" placeholder="password" className="form-control"  />
                    {errors.password  && <p className="pt-2 text-sm text-orange-500">Please enter valid password</p>}
                </label>
                <button className="btn">Sign in</button>
                <div className="flex flex-row space-x-2 my-4">
                    <p className="text-[#8d8d8d] text-lg">new to netflix  ?</p> <Link className="hover:underline" to="/signup" >Sign up now</Link>
                </div>

            </form>
      </div>
    </>
  )
}

export default Login
