import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const migrateWithLlama = async (code, target) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "You are a senior JavaScript and TypeScript engineer. You only output valid code.",
      },
      {
        role: "user",
        content: `
Convert the following legacy JavaScript into ${
          target === "typescript"
            ? "TypeScript with proper type annotations"
            : "modern ES6+ JavaScript"
        }.

Rules:
- Output ONLY code
- No explanations
- No markdown
- Preserve logic
- Improve syntax safely

CODE:
${code}
        `,
      },
    ],
  });

  return completion.choices[0].message.content.trim();
};
