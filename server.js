import express from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const anthropic = new Anthropic({
  apiKey: process.env.API_KEY
});

app.post("/analyze", async (req, res) => {
  try {
    const base64 = req.body.image.split(",")[1];

    const response = await anthropic.messages.create({
      model: "claude-3-sonnet-20240229",
      max_tokens: 300,
      messages: [{
        role: "user",
        content: [
          { type: "text", text: "Bu yüzü analiz et, ağrı skoru ver (0-10)" },
          {
            type: "image",
            source: {
              type: "base64",
              media_type: "image/png",
              data: base64
            }
          }
        ]
      }]
    });

    res.json({ result: response.content[0].text });

  } catch (e) {
    res.status(500).send("Hata");
  }
});

app.get("/", (req, res) => {
  res.send("Server çalışıyor");
});

app.listen(3000);