import React from 'react'
import { assests } from '../assets/asset'
import { Context } from "../context/AppContext";
import  { useContext } from 'react'

const Header = () => {
    const {userDataNew}=useContext(Context)
    return (
        <div className="flex flex-col items-center mt-20 px-4 text-center text-gray-800">
            <img className="w-36 h-36 rounded-full mb-6" src={assests.header_img}></img>
            <h1 className='flex items-center gap-2 text-xl sm: text-3xl font-medium mb-2'>Hey {userDataNew ? userDataNew.name : "Superstar"}! 
                <img className="w-8 aspect-square" src={assests.hand_wave}></img>
            </h1>
            <h2 className="text-3xl sm: text-5xl font-semibold mb-4">Welcome to Our App</h2>
            <p className="mb-8 max-w-md">Let's start with quick tour and we will have you up and running in no time!</p>
            <button className="border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all">Gets Started</button>

        </div>
    )
}

export default Header
