import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json({ limit: "1mb" }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const BASE_URL = process.env.YAMIFY_INFERENCE_BASE_URL || "https://www.yamify.co/api/inference/v1";
const API_KEY = process.env.YAMIFY_INFERENCE_API_KEY || "";

app.get("/healthz", (_req, res) => res.status(200).send("ok"));

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(400).json({
        error: "Missing YAMIFY_INFERENCE_API_KEY. Set it in your app env vars on Yamify.",
      });
    }

    const messages = Array.isArray(req.body?.messages)
      ? req.body.messages
      : [{ role: "user", content: String(req.body?.message || "") }];

    const body = {
      model: "yamify/gemma4",
      stream: false,
      temperature: typeof req.body?.temperature === "number" ? req.body.temperature : 0.2,
      max_tokens: typeof req.body?.max_tokens === "number" ? req.body.max_tokens : 256,
      messages,
    };

    const r = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    const contentType = r.headers.get("content-type") || "";
    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({
        error: "Upstream inference error",
        status: r.status,
        contentType,
        body: text.slice(0, 2000),
      });
    }

    const json = await r.json();
    const reply = json?.choices?.[0]?.message?.content ?? "";
    return res.json({ reply, raw: json });
  } catch (e) {
    return res.status(500).json({ error: String(e?.message || e) });
  }
});

app.use("/", express.static(path.join(__dirname, "static")));

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Gemma 4 chatbot listening on :${PORT}`);
});

