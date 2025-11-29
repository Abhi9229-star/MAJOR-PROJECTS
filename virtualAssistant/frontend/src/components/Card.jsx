import React, { use } from 'react'
import { useContext } from 'react'
import { userDataContext } from '../context/UserContext'
function Card({ image }) {
  const { serverUrl, userData, setUserData, frontendImage, setFrontendImage, backendImage, setBackendImage, selectedImage, setSelectedImage } = useContext(userDataContext)
  return (
    <div className={`w-20 h-40 lg:w-[150px] lg:h-[250px] bg-[#141470] border-2 border-[blue] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white ${selectedImage === image ? "border-white border-4 shadow-2xl shadow-blue-950" : null}`} onClick={() => {
      setSelectedImage(image)
      setFrontendImage(null)
      setBackendImage(null)
    }}>
      <img src={image} className='h-full object-cover'
      />
    </div>
  )
}

export default Card
