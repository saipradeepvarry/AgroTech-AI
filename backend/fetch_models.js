import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../frontend/.env') });

const API_KEY = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

async function listModels() {
  try {
    const responseBeta = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
    const dataBeta = await responseBeta.json();
    if (dataBeta.models) {
        const models = dataBeta.models.map(m => m.name).join("\n");
        fs.writeFileSync('full_models.txt', models, 'utf8');
        console.log("Wrote models to full_models.txt");
    } else {
        console.log("No models found:", JSON.stringify(dataBeta));
    }
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();
