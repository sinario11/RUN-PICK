
import { GoogleGenAI, Type } from "@google/genai";
import { Course, RunSession } from "../types";

// Always use named parameter and process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCourseInsight = async (course: Course) => {
  const prompt = `Analyze this running course:
  Name: ${course.name}
  Distance: ${course.distance} km
  Facilities Found: ${course.poiSummary?.toilets} toilets, ${course.poiSummary?.drinkingWater} water fountains.
  Safety Features: ${course.poiSummary?.cctv} CCTV cameras nearby, ${course.poiSummary?.crosswalks} crosswalks.
  
  Explain why this course is good for running, mentioning safety, facilities, and terrain strategy. Keep it concise (3-4 sentences).`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate AI insight. This course looks great for a run though!";
  }
};

export const generateSNSPost = async (session: RunSession) => {
  const prompt = `Generate a high-energy running SNS post for a runner who just completed:
  Distance: ${session.distance.toFixed(2)} km
  Time: ${Math.floor(session.elapsedTime / 60)} minutes
  Pace: ${session.avgPace} /km
  Calories: ${session.calories} kcal
  Mode: ${session.mode}
  
  Include emojis and popular running hashtags. Focus on achievement and health. Output only the post text.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Just crushed my run! 🏃‍♂️💨 #RunningLoopPro #RunnerLife";
  }
};
