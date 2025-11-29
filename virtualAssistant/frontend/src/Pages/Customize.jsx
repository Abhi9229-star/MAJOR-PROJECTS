import React, { useContext, useRef } from 'react'
import { useState } from 'react'
import Card from '../components/Card'
import image1 from '../assets/image1.png'
import image2 from '../assets/image2.jpg'
import image4 from '../assets/image4.png'
import image5 from '../assets/image5.png'
import image6 from '../assets/image6.jpeg'
import image7 from '../assets/image7.jpeg'
import { RiImageAddLine } from "react-icons/ri";
import { userDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from "react-icons/io";
function Customize() {
  const { serverUrl, userData, setUserData, frontendImage, setFrontendImage, backendImage, setBackendImage, selectedImage, setSelectedImage } = useContext(userDataContext)

  const navigate = useNavigate()
  const inputImage = useRef();
  const handleImage = (e) => {

    const file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }
  return (
    <div className='w-full h-screen bg-linear-to-t from-[black] to-[#16166e] flex justify-center items-center flex-col p-[120px] gap-5'>
      <IoMdArrowBack className='absolute top-[30px] left-[30px] text-white w-[25px] h-[25px] cursor-pointer' onClick={() => navigate("/")} />
      <h1 className='text-white text-[30px] text-center'>Select your <span className='text-blue-500'>Assistant Image</span></h1>
      <div className='w-[90%] max-w-[90%] flex justify-center items-center flex-wrap gap-5'>
        <Card image={image1} />
        <Card image={image2} />
        <Card image={image4} />
        <Card image={image5} />
        <Card image={image6} />
        <Card image={image7} />

        <div onClick={() => {
          inputImage.current.click()
          setSelectedImage("input")
        }} className={`w-[150px] h-[150px] bg-white/10 border-2 border-dashed border-white rounded-lg flex justify-center items-center cursor-pointer hover:bg-white/20${selectedImage === "input" ? "border-white border-4 shadow-2xl shadow-blue-950" : null}`}>
          {frontendImage ? <img src={frontendImage} alt="custom" className='w-full h-full object-cover rounded-lg' /> : <RiImageAddLine className='text-white text-[50px]' />}
        </div>
        <input type="file" accept="image/*" hidden ref={inputImage} onChange={handleImage} />

      </div>
      {selectedImage ? <button className='min-w-[150px] mt-[30px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] cursor-pointer' onClick={() => navigate("/customize2")}>Next</button> : null}



    </div >
  )
}

export default Customize
