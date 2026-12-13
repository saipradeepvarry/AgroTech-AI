import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
export const genAI = new GoogleGenerativeAI(API_KEY);

export async function identifyPlantDisease(imageFile, cropType = "general") {
  if (!API_KEY) {
    throw new Error("Gemini API Key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const imageData = await fileToGenerativePart(imageFile);

  const prompt = `You are an expert plant pathologist. Analyze this image of a ${cropType} plant. 
  If a disease is detected, provide:
  1. Disease Name
  2. Detailed Description
  3. Common Symptoms
  4. Immediate Recommendations/Remedies
  Format the output as JSON with keys: "prediction", "description", "symptoms", "recommendation".
  If no disease is detected, set "prediction" to "Healthy" and explain why in description.`;

  try {
    const result = await model.generateContent([prompt, imageData]);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from potentially markdown-fenced response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return {
      prediction: "Analysis Complete",
      description: text,
      symptoms: "See description",
      recommendation: "Consult local agricultural extension"
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}

async function fileToGenerativePart(file) {
  const base64EncodedDataPromise = new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
}

// function to analyze agricultural data (Crop, Fertilizer, Soil)
export const analyzeAgriculturalData = async (data, type) => {
  if (!API_KEY) {
    throw new Error("Gemini API Key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    let prompt = "";
    if (type === "crop") {
      prompt = `You are an expert agronomist. Given the following soil and environmental data:
        Nitrogen: ${data.Nitrogen}, Phosphorus: ${data.Phosphorus}, Potassium: ${data.Potassium}, 
        Temperature: ${data.Temperature}, Humidity: ${data.Humidity}, pH: ${data.ph}, Rainfall: ${data.Rainfall}.
        Predict the MOST suitable crop.
        Provide a detailed response in JSON format: 
        { 
          "prediction": "Crop Name", 
          "explanation": "Detailed professional reasoning why this crop is selected.",
          "details": "Key crop information (e.g., planting depth, spacing, maturity time, expected yield)",
          "soilGuide": "Specific soil management tips (e.g., recommended fertilizer ratio, pH adjustment tactics, organic matter needs)"
        }`;
    } else if (type === "fertilizer") {
      prompt = `You are an expert soil scientist. Given the following data:
        Temperature: ${data.Temperature || data.Temparature}, Humidity: ${data.Humidity}, Moisture: ${data.Moisture}, 
        Soil Type: ${data.Soil_Type}, Crop Type: ${data.Crop_Type}, 
        Nitrogen: ${data.Nitrogen}, Potassium: ${data.Potassium}, Phosphorous: ${data.Phosphorous}.
        Predict the MOST suitable fertilizer.
        Provide a detailed response in JSON format: 
        { 
          "prediction": "Fertilizer Name", 
          "explanation": "Scientific rationale for this choice.",
          "applicationGuide": "Step-by-step application instructions (e.g., dosage per acre, method of application, best time of day, and safety precautions)"
        }`;
    } else if (type === "soil") {
      prompt = `You are an expert pedologist. Given the following soil analysis:
        N: ${data.N}, P: ${data.P}, K: ${data.K}, pH: ${data.pH}, EC: ${data.EC}, OC: ${data.OC}, 
        S: ${data.S}, Zn: ${data.Zn}, Fe: ${data.Fe}, Cu: ${data.Cu}, Mn: ${data.Mn}, B: ${data.B}.
        Assess the overall soil quality and provide a status (e.g., Fertile, Needs Nitrogen, etc.).
        Provide a concise response in JSON format: { "prediction": "Soil Status", "explanation": "Brief breakdown" }`;
    } else if (type === "rotation") {
      prompt = `You are an expert agronomist. Given the cropping history and soil status:
        Previous Crop: ${data.previousCrop}, Soil Type: ${data.soilType}, 
        Moisture Level: ${data.moistureLevel}%, N: ${data.N}, P: ${data.P}, K: ${data.K}.
        Provide a detailed recommendation for the next crop following crop rotation principles.
        Include:
        1. Recommended Crop
        2. Why it follows crop rotation benefits (e.g., nitrogen fixation, soil health)
        3. Predicted benefit level (High/Medium/Low)
        Provide response in JSON format: { "prediction": "Crop Name", "explanation": "Detailed reason", "benefit": "High" }`;
    }

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return { prediction: "Analysis complete", explanation: text };
  } catch (error) {
    console.error("Gemini Agricultural Analysis Error:", error);
    throw error;
  }
};

export const findSoilLabs = async (location) => {
  if (!API_KEY) {
    throw new Error("Gemini API Key is missing. Please add VITE_GEMINI_API_KEY to your .env file.");
  }
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const prompt = `You are an expert in Indian agricultural infrastructure. 
      Find REAL-WORLD certified soil testing laboratories in or very near the location: "${location}".
      Return exactly 3-5 real results in a JSON array format. 
      Each object must have:
      - "name": Full official name of the laboratory.
      - "latitude": Accurate decimal latitude.
      - "longitude": Accurate decimal longitude.
      - "link": A functional Google Maps search URL for that specific lab.
      
      Requirements:
      1. ONLY return real, known facilities (e.g., KVKs, Government labs, University labs, or certified private labs).
      2. If you find fewer than 3, return whatever real ones exist.
      3. Return ONLY the JSON array. No markdown, no preamble.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return [];
  } catch (error) {
    console.error("Gemini Lab Search Error:", error);
    throw error;
  }
};
