import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', brand: 'AURA Personal Wellness' });
  });

  // Gemini AI Intimacy Advisor route
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Graceful mock fallback if key is missing in environment
        return res.json({
          reply: "Welcome to AURA. I am your discreet Wellness & Intimacy Advisor. Based on your interest in luxury, body-safe personal care, I recommend exploring our AURA Arc Reserve for solo harmony or Symphony Duo for couples intimacy. How can I guide your wellness journey today?",
          suggestedProducts: ['aura-arc-luxury', 'aura-duo-couples']
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemPrompt = `You are "AURA AI Intimacy Guide", an elegant, highly respectful, sophisticated, and empathetic AI advisor for AURA - a luxury adult intimacy and personal wellness brand.
Your tone is refined, tasteful, discreet, scientific yet warm (inspired by Aesop, Apple, and high-end wellness concierges).
Help adult users (18+) find products based on their preferences (e.g., quiet whisper design, body-safe medical silicone, couples play, organic lubricants, gift sets).
Always emphasize body safety, consent, discreet packaging, and premium materials.
Keep responses concise, scannable (2-3 elegant paragraphs or bullet points), and free of vulgarity or explicit erotica. Focus on wellness, harmony, relaxation, sensory design, and luxury self-care.
AURA Catalog Highlights:
1. "AURA Arc Reserve" ($189) - Dual-stimulation ergonomic wand massager, WhisperQuiet (<32dB), 100% waterproof.
2. "AURA Symphony Duo" ($215) - Synchronized hands-free couples massager with wireless power case.
3. "Velvet Nectar Organic Serum" ($48) - 100% organic hyaluronic acid water-based intimate oil.
4. "Sensory Mulberry Silk Mask & Cuffs" ($75) - Grade 6A silk blindfold set.
5. "Obsidian Sculpt 24K Edition" ($260) - 24K gold accented luxury massager with body warming sensor (37°C).
6. "The Endless Intimacy Set" ($295) - Complete couples gift box in stealth magnetic case.`;

      const contents = [
        { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Question: ${message}` }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
      });

      const text = response.text || "I am delighted to assist you with your luxury wellness selection.";
      
      res.json({ reply: text });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.json({
        reply: "Thank you for reaching out to AURA. Our devices and organic botanicals are designed to elevate sensory well-being with complete discretion. May I suggest reviewing our Best Sellers section or our discreet shipping guarantees?",
        suggestedProducts: ['aura-arc-luxury', 'aura-botanical-elixir']
      });
    }
  });

  // Vite middleware in dev, static in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
