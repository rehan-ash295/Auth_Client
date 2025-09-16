import React, { useContext } from 'react'
import { assests } from '../assets/asset'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useRef } from 'react'
import { Context } from "../context/AppContext";
import axios from 'axios';
import { toast } from 'react-toastify';


const ResetPassword = () => {
  axios.defaults.withCredentials = true;

  const { backendUrl, setloggedin, getUserData, isLoggedin, userDataNew } = useContext(Context)
  const [email, setEmail] = useState("")
  const [newPassword, setPassword] = useState("");
  const [isEmailSent, setEmailsent] = useState("");
  const [otp, setOtp] = useState(0)
  const [isOtpSubmit, setSubmitOtp] = useState(false)
  const navigate = useNavigate();


  const Inputrefs = useRef([]);

  const onEmailSubmit = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post(backendUrl + "/api/auth/set-reset-otp", { email })
      data.success ? toast.success(data.message) : toast.error(data.message)
      setEmailsent(true)
      

    } catch (error) {
      toast.error(error.message)


    }



  }

  
  const onOtpSubmit = async (e) => {
    try {
      e.preventDefault();
      const otpArray= Inputrefs.current.map(e=> e.value);
      const otp= otpArray.join("");
      setOtp(otp)
      setSubmitOtp(true);

      
    
      

    } catch (error) {
      toast.error(error.message)


    }



  }

  const onNewPasswordSubmit = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post(backendUrl + "/api/auth/reset-password", { email, otp, newPassword})
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && navigate("/login")

    } catch (error) {
      toast.error(error.message)


    }



  }

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < Inputrefs.current.length - 1) {
      Inputrefs.current[index + 1].focus();
    }

  }

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      Inputrefs.current[index - 1].focus();

    }

  }

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteVal = e.clipboardData.getData("text")
    const pasteArray = pasteVal.split("");
    pasteArray.forEach((element, index) => {
      if (Inputrefs.current[index]) {
        Inputrefs.current[index].value = element
      }


    });


  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400">
      <img onClick={() => navigate("/")} src={assests.logo} className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'></img>
      {!isEmailSent &&
        <form onSubmit={onEmailSubmit} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset your Password</h1>
          <p className='text-center mb-6 text-indigo-300'>Enter your registered Email id</p>
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assests.mail_icon} className='w-3 h-3'></img >
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Email id' className='bg-transparent outline-none text-white' required
            ></input>
          </div>
          <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>Submit</button>

        </form>
      }

      {/*otp*/}
      {isEmailSent && !isOtpSubmit &&
        <form onSubmit={onOtpSubmit} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Your Password OTP</h1>
          <p className='text-center mb-6 text-indigo-300'>Enter the six digit code sent to your email</p>
          <div onPaste={handlePaste} className='flex justify-between mb-8'>
            {Array(6).fill(0).map((_, index) => (
              <input  type="text" ref={e => Inputrefs.current[index] = e}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                maxLength="1" key={index} className="w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md"></input>


            ))}

          </div>
          <button className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full">Submit</button>

        </form>
      }

      {/* Enter your new password */}
      {isOtpSubmit && isEmailSent &&

        <form onSubmit={onNewPasswordSubmit} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
          <h1 className='text-white text-2xl font-semibold text-center mb-4'>New Password</h1>
          <p className='text-center mb-6 text-indigo-300'>Enter your New Password</p>
          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <img src={assests.lock_icon} className='w-3 h-3'></img >
            <input value={newPassword} onChange={(e) => setPassword(e.target.value)} type="Password" placeholder='New Password' className='bg-transparent outline-none text-white'></input>
          </div>
          <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>Submit</button>

        </form>
      }



    </div>
  )
}

export default ResetPassword
