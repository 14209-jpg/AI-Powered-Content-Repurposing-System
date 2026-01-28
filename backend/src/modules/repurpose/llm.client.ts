// backend/src/modules/repurpose/llm.client.ts
import axios from "axios";

const LLM_URL = process.env.LLM_URL || "http://localhost:8000";

export async function genText(prompt: string) {
  const res = await axios.post(`${LLM_URL}/generate`, { prompt, max_tokens: 256 });
  return res.data.text as string;
}
