const OpenAI = require("openai");
require("dotenv").config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateQuestionsFromProfile({ skills }) {
  const skillText =
    skills && skills.length > 0 ? skills.join(", ") : "general technical skills";

  const prompt = `
  You are an expert interviewer. Based ONLY on the following candidate skills,
  generate interview questions.

  Candidate Skills: ${skillText}

  Requirements:
  - Always generate exactly 5 technical questions directly related to the listed skills.
  - Always generate exactly 3 behavioral (STAR method) questions.
  - Always generate exactly 2 situational / scenario-based questions.
  - Do NOT include explanations or extra text.
  - Strictly output valid JSON in this format:
  {
    "technical": ["..."],
    "behavioral": ["..."],
    "situational": ["..."]
  }
  `;

  try {
    const res = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an AI that strictly returns JSON without explanations.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
    });

    let text = res.choices[0].message.content.trim();
    console.log("🔎 Raw OpenAI response:", text);

    // Clean code fences if any
    text = text.replace(/```json|```/g, "").trim();

    return JSON.parse(text);
  } catch (err) {
    console.error("❌ OpenAI Error:", err);
    return { technical: [], behavioral: [], situational: [] };
  }
}

module.exports = { generateQuestionsFromProfile };
