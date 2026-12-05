/**
 * Vercel / Netlify compatible serverless proxy for Gemini API.
 * Keeps GEMINI_API_KEY on the server side via process.env.GEMINI_API_KEY.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
  }

  try {
    const { contents, systemInstruction } = req.body || {};
    if (!Array.isArray(contents)) {
      return res.status(400).json({ error: "Invalid request payload." });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction,
        contents,
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 300
        }
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: data?.error?.message || "Gemini API error" });
    }
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Failed to contact Gemini API." });
  }
}
