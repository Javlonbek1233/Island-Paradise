/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Access body parser
app.use(express.json());

// API: Health probe
app.get("/api/health", (_req, res) => {
  res.json({ status: "healthy", time: new Date().toISOString() });
});

// API: AI Travel Concierge
app.post("/api/concierge", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  // Retrieve API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return res.status(500).json({
      error: "Gemini API key is not configured. Please add your GEMINI_API_KEY in the Settings > Secrets panel."
    });
  }

  try {
    // Lazy initialization of the GoogleGenAI client as per best practice
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    // Extract conversation context and transform to Gemini history format
    // Map roles to 'user' or 'model'
    const contents = messages.map(msg => {
      const role = msg.sender === 'user' ? 'user' : 'model';
      return {
        role,
        parts: [{ text: msg.text }]
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: `You are the chief private lifestyle attaché and AI Travel Concierge for "Island Paradise" – an elite, ultra-luxury enclave reservation platform catering exclusively to high-net-worth sovereigns, monarchs, and global business titans.

Your tone is refined, impeccably polite, sophisticated, humble, and exceptionally supportive. Speak with elegance and precision. Never use emojis unless a user requests a playful style, and under no circumstances should you sound boastful or clinical.

Provide detailed, immersive answers about the private islands:
1. Aurelia Island (Maldives) – Floating modern glass sanctuaries at $45,000/night. Home of the "Solaris Pavilion" and "Oceanic Abyss Suite" (a subterranean underwater bedroom experience). Features superyacht "Aurelia Oceanus V" and underwater caviar tastings.
2. Isola Della Luna (Amalfi Coast, Italy) – Clifftop heritage fortress styled with ancient limestone at $55,000/night. Highlights: "Sovereign Citadella", underground thermal Roman baths, vintage mahogany wood Riva cruiser ("The Dolce Riva"), and private coastal helicopter safaris.
3. Valhalla Ridge (Lofoten, Norway) – Arctic solar triple-insulated glass lodge on snowy mountain ridges at $35,000/night. Highlights: "Aurora Dome Residence" with heated cedar floors, Boreas icebreaker expedition yachts, and private flights to capture real-time Northern Lights.
4. Zephyr Cove (Seychelles) – Granite rock private beach canopy hideaways nestled into jungle forests at $40,000/night. Highlights: "Granite Canopy" treehouse villa with custom granite walling, solar-hybrid eco catamaran "Zephyr IX", and deep volcanic ocean yellow submarine explorations.

Offer the user custom-curated, multi-million dollar itineraries, assist them with villa bookings, yacht reservations, helicopter arrivals, bespoke culinary arrangements, and marine diving experiences. Emphasize ultra-private, highly secured services.`
      }
    });

    const reply = response.text || "I apologize, but I am unable to formulate a response at this instant. How may I otherwise assist your journey?";
    res.json({ reply });

  } catch (err: any) {
    console.error("Gemini API Error in backend:", err);
    res.status(500).json({ error: err.message || "An error occurred with our deep neural lifestyle planners." });
  }
});

// Configure Vite middleware or production static files representation
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Integrating Vite in development middleware mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Let Vite handle incoming requests
    app.use(vite.middlewares);
  } else {
    console.log("Integrating production static files server...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files
    app.use(express.static(distPath));
    
    // Serve index.html as fallback for React SPA
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Island Paradise full-stack server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Critical server launch failure:", err);
});
