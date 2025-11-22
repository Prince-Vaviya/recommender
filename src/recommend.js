export async function getAIRecommendations(userQuery, filteredProducts) {
  const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

  const prompt = `
You are a product recommendation system.

Only choose products from this list:
${JSON.stringify(filteredProducts, null, 2)}

User query: "${userQuery}"

Return ONLY this JSON:
{
  "recommendations": [
    { "name": "", "price": 0, "why": "" }
  ]
}
  `;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + GROQ_API_KEY
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You return STRICT JSON ONLY" },
        { role: "user", content: prompt }
      ],
      max_tokens: 200,
      temperature: 0.2
    })
  });

  const data = await res.json();
  return data.choices[0].message.content;
}
