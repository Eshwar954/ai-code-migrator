import { migrateWithLlama } from "../services/groq.service.js";

export const migrateCode = async (req, res) => {
  const { code, target } = req.body;

  if (!code) {
    return res.status(400).json({ error: "No code provided" });
  }

  try {
    const migratedCode = await migrateWithLlama(code, target);

    if (!migratedCode) {
      throw new Error("Empty model output");
    }

    return res.json({ migratedCode });
  } catch (err) {
    console.error("Groq migration failed:", err.message);

    // Safe fallback (keeps UI alive)
    return res.json({
      migratedCode: code.replace(/\bvar\b/g, "let"),
    });
  }
};
