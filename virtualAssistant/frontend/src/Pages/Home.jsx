import React from 'react'
import { useContext, useEffect, useState, useRef } from 'react'
import { userDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { set } from 'mongoose'
function Home() {
  const navigate = useNavigate()
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext)
  const [listening, setListening] = useState(false);
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;
  const handleLogout = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate("/signIn")

    } catch (error) {
      console.log(error)
    }
  }


  // ...existing code...
  // ...existing code...
  const speak = (text) => {
    if (!text) return;
    // stop any queued speech
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    // ensure audible settings
    utterance.lang = 'en-US';
    utterance.volume = 1;
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => {
      isSpeakingRef.current = true;
      // stop recognition while speaking to avoid conflicts
      try { recognitionRef.current?.stop(); } catch (e) { }
    };
    utterance.onend = () => {
      isSpeakingRef.current = false;
      // small delay, then restart recognition if available
      setTimeout(() => recognitionRef.current?.start(), 200);
    };

    synth.speak(utterance);
  }
  // ...existing code...

  // Removed duplicate recognition.onresult here — recognition is defined inside useEffect
  // ...existing code...

  const handleCommand = (data) => {

    const { type, userInput, response } = data;
    speak(response);
    if (type === "google_search") {
      const query = encodeURIComponent(userInput);
      window.open(`https://www.google.com/search?q=${query}`, '_blank');
    }
    if (type === "calculator_open") {
      window.open(`https://www.online-calculator.com/`, '_blank');
    }
    if (type === "instagram_open") {
      window.open(`https://www.instagram.com/`, '_blank');
    }
    if (type === "facebook_open") {
      window.open(`https://www.facebook.com/`, '_blank');
    }
    if (type === "weather_show") {
      window.open(`https://www.weather.com/`, '_blank');
    }
    if (type === "youtube_search" || type === "youtube_play") {
      console.log("userInput:", userInput);
      const query = encodeURIComponent(userInput);
      window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
    }
  }

  useEffect(() => {


    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.language = 'en-US';
    recognitionRef.current = recognition;


    const isRecognizedRef = { current: false };

    const safeRecognition = () => {
      if (!isSpeakingRef.current && !isRecognizedRef.current) {
        try {
          recognition.start();
          console.log("recognition started")
        } catch (error) {
          if (error.name !== 'InvalidStateError') {
            console.log("start eror", error);
          }
        }
      }
    }

    recognition.onerror = (event) => {
      console.warn("speech recogition error", event.error)
      isRecognizedRef.current = false;
      setListening(false);
      if (event.error !== "aborted" && !isSpeakingRef.current) {
        setTimeout(() => {
          safeRecognition();
        }, 1000);
      }

    }
    recognition.onstart = () => {
      console.log("speech recognition started");

      isRecognizedRef.current = true;
      setListening(true);
    }
    recognition.onend = () => {
      console.log("speech recognition ended");
      isRecognizedRef.current = false;
      setListening(false);
    }
    if (!isSpeakingRef.current) {
      setTimeout(() => {
        safeRecognition();
      }, 1000);
    }

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim()
      console.log("Heard:", transcript);
      if (transcript.includes(userData.assistantName.toLowerCase())) {
        recognition.stop();
        isRecognizedRef.current = false;
        setListening(false);
        const data = await getGeminiResponse(transcript);
        console.log(data)
        // Speak the response

        handleCommand({ ...data, userInput: transcript });
        // my side work

        // MY SIDE WORKS HERE

      }
    }
    const fallback = setInterval(() => {
      if (!isSpeakingRef.current && !isRecognizedRef.current) {
        safeRecognition();
      }
    }, 5000);
    safeRecognition()
    return () => {
      recognition.stop();
      setListening(false);
      isRecognizedRef.current = false;
      clearInterval(fallback);
    }

  }, [])
  return (
    <div className='w-full h-screen bg-linear-to-t from-[black] to-[#16166e] flex justify-center items-center flex-col gap-5'>
      <button type="submit" className='min-w-[150px] mt-[30px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] absolute top-5 right-5' onClick={handleLogout}>
        Log out </button>
      <button type="submit" className='min-w-[150px] mt-[30px] h-[60px] bg-white rounded-full text-black font-semibold text-[19px] absolute top-[100px] right-5 px-5 py-2.5' onClick={() => navigate("/customize")}>Customize Your Assistant </button>
      <div className='w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl'>

        <img src={userData?.assistantImage} alt="assistant" className=' h-full object-cover shadow-lg' />
      </div>
      <h1 className='text-white text-[30px] font-semibold'>I'm {userData?.assistantName}</h1>
    </div >
  )
}

export default Home
