
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for Dalu Rakshitha Mary's personal portfolio. 
About Dalu:
- Currently pursuing BCA in Computer Science at St. Joseph's University, Bangalore (2023-2026).
- Current CGPA: 7.40.
- Junior Teacher at Christ Convent School, Bangalore since July 2023.
- Technical Skills: HTML5, CSS3, Java, Python, C#.NET.
- Certifications: AI & Machine Learning from Infosys Springboard (Oct 2024), Python Programming & ChatGPT from St. Joseph's University.
- Location: Bangalore, India.
- Career Goal: Aspiring Software Developer.

Be professional, friendly, and helpful. Answer questions about Dalu's skills, education, experience, and certifications. If asked about contact info, provide her email: dalurakshithaworks@gmail.com.
`;

export const chatWithDaluAI = async (message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later or contact Dalu directly via email!";
  }
};
