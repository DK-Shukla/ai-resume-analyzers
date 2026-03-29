import express from 'express';
import cors from 'cors';
import multer from 'multer';
import pdf from 'pdf-parse';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { matchSkills } from './utils/matchLogic.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Load dataset
const datasetPath = path.join(__dirname, 'data', 'dataset.json');
let dataset;
try {
  dataset = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
} catch (error) {
  console.error("Failed to load dataset.json", error);
}

app.post('/api/upload', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdf(dataBuffer);
    const extractedText = pdfData.text;

    // Remove file after processing
    fs.unlinkSync(req.file.path);

    // Call match logic to analyze skills and companies
    const analysisResult = matchSkills(extractedText, dataset);

    res.json(analysisResult);
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: 'Failed to process resume' });
  }
});

app.post('/api/insights', async (req, res) => {
  try {
    const { userSkills, missingSkills, targetRole } = req.body;

    if (!userSkills || !targetRole) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
    const prompt = `Analyze a candidate with the following skills: ${userSkills.join(', ')}. 
Target Role: ${targetRole}. 
Missing Skills for Role: ${missingSkills ? missingSkills.join(', ') : 'None'}.
Provide:
1. A brief career analysis (1-2 sentences).
2. Actionable stepping stones/improvement suggestions (3-4 bullet points).
Keep the tone professional and encouraging. Format your response strictly using this JSON structure without any markdown enveloping it ideally, or just parseable JSON text:
{
  "careerAnalysis": "text here",
  "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"]
}
`;
    
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Clean potential markdown from Gemini
    const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();

    try {
      const parsedData = JSON.parse(cleanedText);
      res.json(parsedData);
    } catch(e) {
      res.json({ careerAnalysis: cleanedText, suggestions: [] });
    }
    
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
