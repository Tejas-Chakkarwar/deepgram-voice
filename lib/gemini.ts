import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize with API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const generateWithGemini = async (prompt: string, model = "gemini-2.0-flash-lite") => {
  try {
    const modelInstance = genAI.getGenerativeModel({ model });
    const result = await modelInstance.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
};

export const parseResumeWithGemini = async (resumeText: string) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });
  
  const prompt = `Parse this resume text and extract structured data in JSON format:
  
  Resume Text: ${resumeText}
  
  Extract: name, contact info, skills, experience, education, projects
  Return valid JSON only.`;
  
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const generateHTMLResume = async (resumeJson: any) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });
  
  const prompt = `Convert this resume JSON to professional HTML:
  
  ${JSON.stringify(resumeJson, null, 2)}
  
  Requirements:
  - ATS-friendly format
  - Clean, professional styling
  - Responsive design
  - Include all sections: contact, summary, experience, skills, education, projects
  
  Return only HTML code.`;
  
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const optimizeResumeContent = async (originalResume: any, jobDescription: any) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });
  
  const prompt = `Optimize this resume for the given job description:
  
  Original Resume: ${JSON.stringify(originalResume, null, 2)}
  Job Description: ${JSON.stringify(jobDescription, null, 2)}
  
  Focus on:
  - Matching keywords from job description
  - Quantifying achievements
  - Improving action verbs
  - ATS optimization
  
  Return optimized resume JSON.`;
  
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const analyzeTextWithGemini = async (text: string, analysisType: string = "general") => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });
  
  const prompt = `Analyze this text and provide insights for ${analysisType} analysis:
  
  Text: ${text}
  
  Provide:
  - Key insights
  - Recommendations
  - Actionable next steps
  
  Be concise and practical.`;
  
  const result = await model.generateContent(prompt);
  return result.response.text();
};
