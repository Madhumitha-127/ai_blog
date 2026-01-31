import express from "express";
import OpenAI from "openai";
const router = express.Router();

let client = null;
if (process.env.OPENAI_API_KEY) {
  client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

router.post("/summary", async (req, res) => {
  if (!client) {
    return res.json({
      summary: "AI summary unavailable (API key missing)",
    });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "user", content: `Summarize:\n${req.body.content}` },
      ],
    });

    res.json({
      summary: completion.choices[0].message.content,
    });
  } catch {
    res.json({
      summary: "AI summary unavailable",
    });
  }
});

export default router;
