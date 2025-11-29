import React, { useContext, useState } from 'react'
import bg from '../assets/authBg.png'
import { IoEye } from "react-icons/io5";
import { IoEyeOffSharp } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { userDataContext } from '../context/UserContext';

function SignUp() {

  const [showPassword, setShowPassword] = useState(false)
  const { serverUrl, userData, setUserData } = useContext(userDataContext)

  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState("")
  const handleSignUp = async (e) => {
    console.log(name, email, password)
    e.preventDefault()
    setErr("")
    setLoading(true)
    try {
      let result = await axios.post(`${serverUrl}/api/auth/signup`, { name, email, password }, { withCredentials: true })
      setUserData(result.data)
      setLoading(false)
      navigate("/customize")

    } catch (error) {
      console.log(error)
      setUserData(null)
      setErr(error.response.data.message)
      setLoading(false)
    }
  }
  return (
    <div className='w-full h-screen bg-cover flex justify-center items-center' style={{ backgroundImage: `url(${bg})` }} >
      <form onSubmit={handleSignUp} className='w-[90%] h-[600px] max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg shadow-black-950 flex flex-col items-center justify-center gap-5 px-5' >

        <h1 className='text-white text-[30px] font-semibold mb-[30px]'>Register to <span className='text-blue-400'>Virtual Assistant</span></h1>
        <input type="text" placeholder='Enter Your Name' className='w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full text-18px' required value={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder='Enter Your Email' className='w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full text-18px' required value={email} onChange={(e) => setEmail(e.target.value)} />

        <div className='w-full h-[60px] border-2 border-white-transparent text-white rounded-full text-[18px] relative'>
          <input type={showPassword ? "text" : "password"} placeholder='Enter Your Password' className='w-full h-full outline-none bg-transparent text-white placeholder-gray-300 px-5 py-2.5 rounded-full ' required value={password} onChange={(e) => setPassword(e.target.value)} />
          {!showPassword && < IoEye className='absolute top-[18px] right-5 text-[white] w-[25px] h-[25px] cursor-pointer' onClick={() => setShowPassword(true)} />}
          {showPassword && < IoEyeOffSharp className='absolute top-[18px] right-5 text-[white] w-[25px] h-[25px] cursor-pointer' onClick={() => setShowPassword(false)} />}

        </div>
        {err.length > 0 && <p className='text-red-500 text-[16px]  '>*{err}</p>}
        <button type="submit" className='min-w-[150px] mt-[30px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px]' disabled={loading}>{loading ? "Loading..." : "Sign Up"} </button>
        <p className='text-[white] text-[18px] cursor-pointer' onClick={() => navigate('/signin')}>Already have an account ? <span className='text-blue-400 cursor-pointer'>Sign In</span></p>
      </form>
    </div>
  )
}

export default SignUp
