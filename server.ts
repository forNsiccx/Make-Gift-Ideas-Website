import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/generate-gifts", async (req, res) => {
    try {
      const { relationship, age, budget, interests, occasion, isRandom } = req.body;
      
      let contents = "";
      if (isRandom || !relationship) {
         contents = `Generate 12 diverse, highly specific, and creative gift ideas for someone. Provide a good mix of items, experiences, or practical things.`;
      } else {
         contents = `Generate 12 gift ideas. 
Relationship: ${relationship}
Age: ${age || 'Not specified'}
Budget: STRICTLY UNDER $${budget || 500}. Do NOT suggest any items that cost more than $${budget || 500}.
Interests: ${interests || 'Not specified'}
Occasion: ${occasion || 'Not specified'}
Focus on thoughtful, specific items rather than generic categories. Include some unique or clever ideas. It is CRITICAL that every single item is realistic and costs less than the budget of $${budget || 500}.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "A unique short alphanumeric ID" },
                name: { type: Type.STRING, description: "Specific name of the gift product or experience" },
                description: { type: Type.STRING, description: "1-2 sentence description of why it's a good gift" },
                price: { type: Type.STRING, description: "Estimated price string (e.g. '$25', '$40-$60')" },
              },
              required: ["id", "name", "description", "price"]
            }
          }
        }
      });

      const jsonStr = response.text || "[]";
      let ideas = [];
      try {
        ideas = JSON.parse(jsonStr);
      } catch(e) {
        ideas = [];
      }
      res.json({ ideas });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate gift ideas" });
    }
  });

  app.post("/api/generate-message", async (req, res) => {
    try {
      const { giftName, relationship, occasion } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Write a short, heartfelt, and appropriate card message to go along with this gift: "${giftName}".
The recipient is my ${relationship || 'friend'}.
The occasion is ${occasion || 'just because'}.
Keep it under 3 sentences. Do not use quotes around the output.`,
      });
      res.json({ message: response.text?.trim() });
    } catch(error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate message" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
