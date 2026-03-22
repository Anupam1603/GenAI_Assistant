import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateSummary = async (text) => {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant that returns structured JSON output.",
        },
        {
          role: "user",
          content: `
Analyze the following text and return a JSON response with:

- summary (short paragraph)
- keyPoints (array of bullet points)
- actionItems (array of actionable steps)

Text:
${text}

Return ONLY valid JSON. No explanation. No markdown.
          `,
        },
      ],
    });

    const result = response.choices[0].message.content;

    // ✅ THIS is where try-catch goes
    let parsed;

    try {
      parsed = JSON.parse(result);
    } catch (err) {
      console.error("❌ JSON parse failed. Raw output:", result);
      throw new Error("Invalid JSON from AI");
    }

    return parsed;
  } catch (error) {
    console.error("OpenAI Error:", error.message);
    throw new Error("Failed to generate structured summary");
  }
};
