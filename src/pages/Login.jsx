import React, { useContext, useState } from 'react'
import { assests } from '../assets/asset'
import { useNavigate } from 'react-router-dom';
import { Context } from "../context/AppContext";
import { toast } from 'react-toastify';
import axios from 'axios';

const Login = () => {
  const [state, setstate] = useState("signup");
  const [name, setname]=useState("");
  const [email, setemail]=useState("");
  const [password, setpassword]=useState("");
  const navigate= useNavigate();
  const {backendUrl,setloggedin,getUserData}=useContext(Context)

  const submitHandler = async(e)=>{
   
    e.preventDefault();
    axios.defaults.withCredentials = true;
     
    try {
  
      if(state==="signup"){
        const response=await axios.post(backendUrl + "/api/auth/register",{name, email,password})
        if(response.data.success){
          setloggedin(true)
          getUserData();
          navigate("/")

        }
        else{
          toast.error("Something went wrong")
        }
      }
      else{
         const response=await axios.post(backendUrl + "/api/auth/login",{email,password})
        if(response.data.success){
          setloggedin(true);
          getUserData();
          navigate("/")

        }
        else{
          toast.error(response.data.message)
        }


      }
      
    } catch (error) {
      toast.error("something went wrong")
      
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
      <img onClick={()=> navigate("/")}src={assests.logo} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'></img>
      <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>
        <h2 className='text-3xl font-semibold text-center mb-3'>{state === "signup" ? "create account" : "login to your account"}</h2>
        <p className='text-center text-sm mb-6'>{state === "signup" ? "create your  account" : "login to your account!"}</p>
        <form onSubmit={submitHandler}>
          {state === "signup" && (<div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]'>
            <img src={assests.person_icon} alt=''></img>
            <input onChange={(e)=> setname(e.target.value)} value={name} className='bg-transparent outline-none' type='text' placeholder='Full Name' required></input>
          </div>)}

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]'>
            <img src={assests.mail_icon} alt=''></img>
            <input onChange={(e)=> setemail(e.target.value)} value={email} className='bg-transparent outline-none' type='email' placeholder='Email id' required></input>
          </div>
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]'>
            <img src={assests.lock_icon} alt=''></img>
            <input onChange={(e)=> setpassword(e.target.value)} value={password} className='bg-transparent outline-none' type='password' placeholder='Password' required></input>
          </div>
          {state === "login" && (<p className='mb-4 text-indigo-500 cursor-pointer' onClick={()=> navigate("/reset-password")}>Forgot Password?</p>)}  
          <button className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900'>{state}</button>
        </form>

         {state === "signup" ? (<p className='text-gray-400 text-center text-xs mt-4'>Already have an account? {"  "}
          <span onClick={()=> setstate("login")} className='text-blue-400 cursor-pointer underline'>Login here</span>
        </p>) : <p className='text-gray-400 text-center text-xs mt-4'>Don't have an account? {"  "}
          <span  onClick={()=> setstate("signup")} className='text-blue-400 cursor-pointer underline'>SignUp here</span>
        </p> }
        
      </div>
    </div>
  )
}

export default Login
