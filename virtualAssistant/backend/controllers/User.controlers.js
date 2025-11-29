import User from "../models/user.model.js";
import uploadOnCloudinary from "./../config/cloudinary.js";
import geminiResponse from "../gemini.js";
import moment from "moment";
export const getCurentUser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: "get Current User Error" });
  }
};

export const updateAssistant = async (req, res) => {
  try {
    const { assistantName, imageUrl } = req.body;
    let assistantImage;
    if (req.file) {
      assistantImage = await uploadOnCloudinary(req.file.path);
    } else {
      assistantImage = imageUrl;
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        assistantName,
        assistantImage,
      },
      { new: true }
    ).select("-password");
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: "Update Assistant Error" });
  }
};

export const asktoAssistant = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const userName = user.name;
    const assistantName = user.assistantName;

    const { command } = req.body;

    const result = await geminiResponse(command, assistantName, userName);

    const jsonMatch = result.match(/{[\s\S]*}/);
    if (!jsonMatch) {
      return res.status(400).json({ Response: "Sorry I can't understand" });
    }
    const gemResult = JSON.parse(jsonMatch[0]);
    const type = gemResult.type;
    switch (type) {
      case "get_date":
        return res.json({
          type,
          userInput: gemResult.userinput,
          response: `current date is ${moment().format("YYYY-MM-DD")}`,
        });
      case "get_time":
        return res.json({
          type,
          userInput: gemResult.userinput,
          response: `current time is ${moment().format("hh:mm:A")}`,
        });
      case "get_day":
        return res.json({
          type,
          userInput: gemResult.userinput,
          response: `today is ${moment().format("dddd")}`,
        });
      case "get_month":
        return res.json({
          type,
          userInput: gemResult.userinput,
          response: `today is ${moment().format("MMMM")}`,
        });
      case "google_search":
      case "youtube_search":
      case "youtube_play":
      case "calculator_open":
      case "instagram_open":
      case "facebook_open":
      case "weather_show":
      case "whatsapp_open":
      case "general":
        return res.json({
          type,
          userInput: gemResult.userinput,
          response: gemResult.response,
        });
      default:
        return res
          .status(400)
          .json({ response: "Sorry I can't understand that command" });
    }
  } catch (error) {
    return res.status(400).json({ response: "Ask to Assistant Error" });
  }
};
