import { assests } from '../assets/asset'
import { useRef } from 'react'
import { Context } from "../context/AppContext";
import React, { useContext, useState } from 'react'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';

const EmailVerify = () => {
  axios.defaults.withCredentials= true;
  const {backendUrl,setloggedin,getUserData,isLoggedin,userDataNew}=useContext(Context)
  const navigate= useNavigate()

  const Inputrefs= useRef([]);

  const handleInput=(e, index)=>{
    if(e.target.value.length >0 && index < Inputrefs.current.length -1){
      Inputrefs.current[index+1].focus();
    }

  }

  const handleKeyDown=(e, index)=>{
    if(e.key==="Backspace" && e.target.value==="" && index>0){
      Inputrefs.current[index-1].focus();

    }

  }

  const handlePaste=(e)=>{
   e.preventDefault();
    const pasteVal= e.clipboardData.getData("text")
    const pasteArray= pasteVal.split("");
    pasteArray.forEach((element,index) => {
      if(Inputrefs.current[index]){
        Inputrefs.current[index].value=element
      }

      
    });


  }

  const onSubmitHandler= async(e)=>{
    try {
      e.preventDefault();
      const otpArray= Inputrefs.current.map(e=> e.value);
      const otp= otpArray.join("");

      const {data}= await axios.post(backendUrl + "/api/auth/verify-Account",{otp});

      if(data.success){
        toast.success(data.message);
        getUserData();
        navigate("/")
      }
      else{
        toast.error(data.message);

      }

      
    } catch (error) {

      toast.error(error.message);
      
    } 

 

  }
    useEffect(() => {
  if (isLoggedin && userDataNew?.isAccountVerified) {
    navigate("/");
  }
}, [isLoggedin, userDataNew]);
  return (
    <div  className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400">
      <img onClick={()=> navigate("/")}src={assests.logo} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'></img>
       <form onSubmit={onSubmitHandler} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>Verify your Email</h1>
        <p className='text-center mb-6 text-indigo-300'>Enter the six digit code sent to your email</p>
        <div onPaste={ handlePaste} className='flex justify-between mb-8'>
          {Array(6).fill(0).map((_, index)=>(
            <input type="text" ref={e => Inputrefs.current[index]=e }
            onInput={(e)=> handleInput(e,index)}
            onKeyDown={(e)=> handleKeyDown(e,index)}
             maxLength="1" key={index} className="w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md"></input>
            

          ))}

        </div>
        <button className="w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full">Verify Email</button>

       </form>
      
    </div>
  )
}

export default EmailVerify
