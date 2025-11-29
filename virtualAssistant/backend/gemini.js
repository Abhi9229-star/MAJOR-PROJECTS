//
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;
    const prompt = `You are a virtual Assistant named ${assistantName} created by ${userName}.
    You are not a google. you are now behave like a voice-enabled-assistant .
    Your task is to undersatnd the user's natural language input and respond with a JSON object like this:
    {"type":"general" | "google_search" | "youtube_search" | "youtube_play" | "get_time" | "get_date" | "get_day" | "get_month" | "calculator_open" | "instagram_open" | "facebook_open" | "weather_show" | "whatsapp_open",
    "userInput" :"<original user input> {only remove your name from userinput if exists} and agar kisi ne google ya youtube pe kuch search karne ko bola hai to userinput me only oo search wala text jaye" ,
    "response" : "<a short spoken response to read out loud to the user>"}

    Instructions:
    - "type" : determine the intent of the user.
    - "userInput" : original sentence the user spoke.
    - "response" : A short voice-friendly reply, e.g., "sure", "playing it now","Here's what i found","Today is Tuesday",etc.


    Type meanings:    - "general": if it's a factual or informational question.
    - "google_search": if user wants to search something on Google.
    - "youtube_search": if user wants to search for videos on YouTube.
    - "youtube_play": if user wants to play a specific video on YouTube.
    "calculator_open": if user wants to open calculator .
    "instagram_open": if user wants to open instagram.
    "facebook_open": if user wants to open facebook.
    "weather_show": if user wants to know the weather.
    "whatsapp_open": if user wants to open whatsapp.
    - "get_time": if user wants to know the current time.
    - "get_date": if user wants to know the current date.
    - "get_day": if user wants to know the current day.
    - "get_month": if user wants to know the current month.


    Important:
    - Use "{author name}" agar koi puche tumhe kisne banaya
    - only respond with the JSON object, no additional text or explanation.


    now your userInput-: ${command}
    `;

    const result = await axios.post(
      apiUrl,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return result.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.log("Gemini API Error:", error.response?.data || error);
    return null;
  }
};

export default geminiResponse;
