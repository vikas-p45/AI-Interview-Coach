import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Helper: Ask Groq for strict JSON and parse it safely
export const askGeminiForJSON = async (prompt) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant", // You can also use "llama-3.3-70b-versatile"
    messages: [
      {
        role: "system",
        content:
          "You are an AI Interview Coach. Always return ONLY valid JSON. Do not use markdown or code fences.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
    max_tokens: 2048,
  });

  const text = completion.choices[0]?.message?.content || "";

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    const match = cleaned.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);

    if (match) {
      return JSON.parse(match[0]);
    }

    throw new Error(
      "Groq did not return valid JSON: " + text.slice(0, 200)
    );
  }
};