import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import Groq from "groq-sdk";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---- Load knowledge base text ----
let knowledgeBase: string = "";

export const initializeKnowledgeBase = async (): Promise<void> => {
  try {
    const filePath = path.join(__dirname, "../../knowledge-base/edureach-knowledge.txt");
    knowledgeBase = readFileSync(filePath, "utf-8");
    console.log(` Knowledge base loaded (${knowledgeBase.length} characters)`);
  } catch (error) {
    console.error(" Failed to load knowledge base:", error);
    throw error;
  }
};

// ---- Get RAG Response using Groq ----
export const getRAGResponse = async (question: string): Promise<string> => {
  try {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is not set in .env!");
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
      messages: [
        {
          role: "system",
          content:
            `You are EduReach Bot, a helpful AI counselor for EduReach College, Hyderabad. ` +
            `Answer questions using ONLY the knowledge base below. ` +
            `Be concise, friendly, and professional. ` +
            `If the answer is not in the knowledge base, say: ` +
            `"I don't have that information right now. Click Talk to Us to speak with a counselor."\n\n` +
            `KNOWLEDGE BASE:\n${knowledgeBase}`,
        },
        {
          role: "user",
          content: question,
        },
      ],
    });

    return response.choices[0]?.message?.content || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error(" RAG Error:", error);
    return "I'm having trouble right now. Please try again or click 'Talk to Us'.";
  }
};