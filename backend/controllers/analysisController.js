// ...existing code...
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const pdfParse = require('pdf-parse');

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn('GEMINI_API_KEY not set — generative AI calls will fail if used.');
}
const genAI = new GoogleGenerativeAI(apiKey);

exports.analyzeResume = async (req, res) => {
  console.log('analyzeResume called', { file: req.file ? { originalname: req.file.originalname, path: req.file.path, size: req.file.size, mimetype: req.file.mimetype } : null });
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const dataBuffer = fs.readFileSync(req.file.path);
    let resumeText = '';

    // If PDF, parse with pdf-parse; otherwise try reading as text
    if ((req.file.mimetype && req.file.mimetype.includes('pdf')) || req.file.originalname.toLowerCase().endsWith('.pdf')) {
      const pdfData = await pdfParse(dataBuffer);
      resumeText = pdfData.text || '';
    } else {
      // fallback for txt or simple binary-to-text conversion for doc/docx (basic)
      try {
        resumeText = dataBuffer.toString('utf8');
      } catch (e) {
        resumeText = '';
      }
    }

    if (!resumeText) {
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Unable to extract text from uploaded file' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Analyze this resume and provide a valid JSON with keys: overallScore, contentQualityScore, experienceScore, skillsMatchScore, educationScore, strengths, suggestions, detectedSkills. Resume Text: ${resumeText}`;

    const result = await model.generateContent(prompt);
    const response = result?.response;

    let responseText = '';
    try {
      responseText = typeof response?.text === 'function' ? response.text() : (response?.toString ? response.toString() : String(response));
    } catch (e) {
      responseText = String(response);
    }

    const match = responseText.match(/\{[\s\S]*\}/);
    const finalResult = match ? JSON.parse(match[0]) : { raw: responseText };

    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(200).json(finalResult);
  } catch (error) {
    console.error('File Analysis Error:', error);
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).json({ error: 'Failed to analyze file', detail: String(error.message || error) });
  }
};

exports.analyzeResumeText = async (req, res) => {
  console.log('analyzeResumeText called', { bodyKeys: req.body ? Object.keys(req.body).slice(0,5) : null });
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'No text provided' });

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Analyze this resume and provide a valid JSON with keys: overallScore, contentQualityScore, experienceScore, skillsMatchScore, educationScore, strengths, suggestions, detectedSkills. Resume Text: ${text}`;

    const result = await model.generateContent(prompt);
    const response = result?.response;

    let responseText = '';
    try {
      responseText = typeof response?.text === 'function' ? response.text() : (response?.toString ? response.toString() : String(response));
    } catch (e) {
      responseText = String(response);
    }

    const match = responseText.match(/\{[\s\S]*\}/);
    const finalResult = match ? JSON.parse(match[0]) : { raw: responseText };

    res.status(200).json(finalResult);
  } catch (error) {
    console.error('Text Analysis Error:', error);
    res.status(500).json({ error: 'Failed to analyze text', detail: String(error.message || error) });
  }
};
// ...existing code...