import { GoogleGenAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { clientRequirements, freelancerSkills, tone } = await req.json();

    if (!clientRequirements) {
      return NextResponse.json(
        { error: "Client requirements are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "API Key not configured on server. Please add GEMINI_API_KEY to your environment." },
        { status: 500 }
      );
    }

    // Initialize the client
    const ai = new GoogleGenAI({ apiKey });
    // Use gemini-2.5-flash as it is fast and efficient
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are an expert freelance consultant. Write a professional, highly converting client proposal based on the following details:

CLIENT JOB REQUIREMENTS:
"${clientRequirements}"

MY SKILLS & RELEVANT EXPERIENCE:
"${freelancerSkills || "General Software Engineering, DevOps, and Full-Stack Development"}"

PROPOSAL TONE:
"${tone || "Professional and technical"}"

Instructions:
1. Start with a strong hook acknowledging the client's problem.
2. Outline a concise step-by-step action plan to solve it.
3. Keep it professional, avoiding fluff or excessive greetings.
4. End with a clean call-to-action inviting them to a chat.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ proposal: text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate proposal. Details: " + error.message },
      { status: 500 }
    );
  }
}
