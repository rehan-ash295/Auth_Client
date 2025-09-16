import React from 'react'
import { assests } from '../assets/asset'
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { Context } from '../context/Appcontext';
import { toast } from 'react-toastify';
import axios from "axios";



const Navbar = () => {
  const navigate= useNavigate();
  const {backendUrl,isLoggedin,userDataNew,getUserData,setloggedin,setuserData}=useContext(Context);


  const sendVerifyOtp= async()=>{
    try {
      axios.defaults.withCredentials = true;
      const {data}= await axios.post(backendUrl + "/api/auth/send-verify-otp");
      if(data.success){
        navigate("/email-verify")
        toast.success(data.message)
      }
      else{
        toast.error(data.message)

      }

      
    } catch (error) {
      toast.error(error.message)
      
    }
  }
  const logout= async()=>{
    console.log("logged out ")
    axios.defaults.withCredentials = true;
    try {
      const {data}= await axios.post(backendUrl + "/api/auth/logout");
      {data.success && setloggedin(false)};
      {data.success && setuserData(false)};

    navigate("/")


      
    } catch (error) {

      toast.error(error.message)
      
    }

  }
  return (
    <div className="w-full flex justify-between items-center p-4 sm: p-6 sm: px-24 abosolute top-0" > 
        <img src={assests.logo} className='w-28 sm:w-32'></img>
        {userDataNew ? <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group '>
          {userDataNew.name[0].toUpperCase()}
          <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10' > 
            <ul className='list-none m-0 p-2 bg-gray-100 text-sm'>
              {!userDataNew.isAccountVerified &&  <li className='py-1 px-2 hover:bg-gray-200 cursor-pointer' onClick={()=> sendVerifyOtp()}>Verify Email</li> }   
              <li onClick={()=> logout()} className='py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10'>Logout</li>
            </ul>

          </div>

        </div> : <button onClick={()=>{navigate("/login")}} className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover: bg-gray-100 transition-all'>Login <img src={assests.arrow_icon}></img></button>}
          
    </div>
  )
}

export default Navbar
