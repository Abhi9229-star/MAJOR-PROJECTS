import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { userDataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { set } from 'mongoose'
// import { useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from "react-icons/io";

function Customize2() {
  const { userData, backendImage, selectedImage, serverUrl, setUserData } = useContext(userDataContext)
  const [assistantName, setAssistantName] = useState(userData?.assistantName || "")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const handleUpdateAssistant = async () => {
    setLoading(true)
    try {
      let formData = new FormData();
      formData.append("assistantName", assistantName);
      if (backendImage) {
        formData.append("assistantImage", backendImage);
      } else {
        formData.append("imageUrl", selectedImage);
      }
      const result = await axios.post(`${serverUrl}/api/user/update`, formData, { withCredentials: true });
      setLoading(false)
      console.log(result.data);
      setUserData(result.data);
      navigate("/");
    } catch (error) {
      setLoading(false)
      console.log("Error updating assistant:", error);
    }
  }
  return (
    <div className='w-full h-screen bg-linear-to-t from-[black] to-[#16166e] flex justify-center items-center flex-col p-[120px] gap-5 relative'>
      <IoMdArrowBack className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer' onClick={() => navigate("/customize")} />
      <h1 className='text-white text-[30px] text-center'>Enter Your <span className='text-blue-500'>Assistant Name</span></h1>
      <input type="text" placeholder='Enter Your Assistant Name' className='w-full max-w-[600px] h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full text-18px'
        required onChange={(e) => setAssistantName(e.target.value)
        } />
      {assistantName && <button type='button' className='min-w-[300px] mt-[30px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] cursor-pointer' disabled={loading} onClick={() => {

        handleUpdateAssistant()
      }}>{!loading ? `Finally create Your Assistant` : "Loading..."}</button>}

    </div >
  )
}

export default Customize2
