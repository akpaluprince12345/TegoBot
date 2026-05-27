export default async function handler(req, res) {
  const { messages } = req.body;

  const response = await fetch("https://api.groq.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization":`Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body:JSON.stringify({
      model: "llama-3.1-70b-versatile",
      messages: messages,
      max_tokens: 500
    })
  });

  const data = await response.json();
  res.json({ reply: data.choices[0].message.content });
}