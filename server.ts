import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK to fail gracefully if the key is missing
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (ai) return ai;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it in the Secrets panel.");
  }
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return ai;
}

// 1. Custom Recipe Generator using Gemini MimeType/responseSchema JSON
app.post("/api/recipe/generate", async (req, res) => {
  try {
    const { prompt, restrictions, duration } = req.body;
    const client = getGeminiClient();

    const systemInstruction = `You are NalaChef AI, an expert Michelin-starred culinary assistant. 
Create an amazing, delicious, original recipe based on the user's available ingredients and options.
Always format your response strictly according to the requested JSON schema. Include a realistic cooking experience.`;

    const contents = `Create a custom recipe for: "${prompt}". 
Dietary restrictions or preferences: ${restrictions || "None"}.
Time limit / preference: ${duration || "Any"}.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Catchy, elegant culinary name of the recipe." },
            description: { type: Type.STRING, description: "A highly descriptive, appetizing preview of the dish." },
            prepTime: { type: Type.STRING, description: "Prep duration, e.g., '10 mins'." },
            cookTime: { type: Type.STRING, description: "Cook duration, e.g., '20 mins'." },
            servings: { type: Type.INTEGER, description: "Default number of servings (e.g., 2 or 4)." },
            difficulty: { type: Type.STRING, description: "Easy, Medium, or Hard." },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Ingredient name." },
                  amount: { type: Type.NUMBER, description: "Numerical amount (e.g. 1.5, 200)." },
                  unit: { type: Type.STRING, description: "Unit, e.g., 'tbsp', 'g', 'cups', 'pcs', or 'to taste'." },
                },
                required: ["name", "amount", "unit"],
              },
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING, description: "Step-by-step culinary direction." },
            },
            nutrition: {
              type: Type.OBJECT,
              properties: {
                calories: { type: Type.INTEGER, description: "Calories per serving." },
                protein: { type: Type.STRING, description: "Protein content, e.g., '25g'." },
                carbs: { type: Type.STRING, description: "Carbohydrate content, e.g., '12g'." },
                fat: { type: Type.STRING, description: "Fat content, e.g., '8g'." },
              },
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING, description: "Chef secrets, plating tips, or pairing suggestions." },
            },
          },
          required: ["title", "description", "prepTime", "cookTime", "servings", "difficulty", "ingredients", "instructions"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const recipe = JSON.parse(text);
    res.json({ success: true, recipe });
  } catch (error: any) {
    console.error("Recipe generation error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Chat / Substitution / Scaling Culinary Helper
app.post("/api/recipe/chat", async (req, res) => {
  try {
    const { message, recipeTitle, ingredients, history } = req.body;
    const client = getGeminiClient();

    const systemInstruction = `You are NalaChef AI, an encouraging and ultra-competent culinary advisor assisting users in their kitchen.
The user is currently preparing or reviewing the recipe: "${recipeTitle}".
Here are the ingredients in this recipe: ${JSON.stringify(ingredients)}.

Answer the user's question with culinary professionalism. If they ask about:
1. Ingredient substitutions (e.g., gluten-free, dairy-free alternatives), give exact, proportional replacements.
2. Cooking adjustments or technique instructions, provide clear culinary tips.
3. Scaling calculations, help them double, triple, or half the proportions.
4. Wine or beverage pairings, give appetizing suggestions.

Keep responses concise, warm, highly practical, and formatted in elegant markdown. Avoid lengthy generic preambles.`;

    const contents = history && Array.isArray(history) 
      ? [...history, { role: "user", parts: [{ text: message }] }]
      : message;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.6,
      },
    });

    res.json({ success: true, answer: response.text });
  } catch (error: any) {
    console.error("Recipe Chat error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Serve static assets or mount Vite dev server middleware
const startApp = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NalaChef Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
};

startApp().catch((err) => {
  console.error("Failed to start server:", err);
});
