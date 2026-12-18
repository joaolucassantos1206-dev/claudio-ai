import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body || {};
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "A chave da IA ainda não foi configurada no servidor." });
    }
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Envie uma mensagem para começar." });
    }
    const safeMessages = messages.slice(-20).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 5000)
    }));
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: "Seu nome é Claudio AI. Você é um assistente útil, claro, educado e responsável. Responda em português quando o usuário escrever em português." },
          ...safeMessages
        ]
      })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("AI provider error:", data);
      return res.status(502).json({ error: "Não foi possível obter uma resposta da IA. Confira a configuração do serviço." });
    }
    res.json({ reply: data.choices?.[0]?.message?.content || "Não consegui gerar uma resposta." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro interno. Tente novamente." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Claudio AI rodando na porta ${port}`));
