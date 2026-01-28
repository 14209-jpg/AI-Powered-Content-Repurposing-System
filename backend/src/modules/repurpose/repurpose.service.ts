import { prisma } from "../../db/prisma";

export async function generateOutputs(params: { userId: string; inputUrl: string }) {
  // For now: minimal “quality not priority” generator.
  // Later: replace this block with Hugging Face LLM + Diffusers + text-to-video pipeline workers.
  const source = await prisma.source.create({
    data: { url: params.inputUrl, title: "Imported Article (placeholder)" },
  });

  const outputs = await prisma.generatedOutput.createManyAndReturn({
    data: [
      { userId: params.userId, sourceId: source.id, platform: "tiktok", kind: "video", text: "TikTok script (placeholder)", mediaUrl: "https://example.com/video.mp4" },
      { userId: params.userId, sourceId: source.id, platform: "facebook", kind: "image", text: "FB caption (placeholder)", mediaUrl: "https://example.com/image1.png" },
      { userId: params.userId, sourceId: source.id, platform: "instagram", kind: "image", text: "IG caption (placeholder)", mediaUrl: "https://example.com/image2.png" },
      { userId: params.userId, sourceId: source.id, platform: "x", kind: "text", text: "X thread (placeholder)" },
      { userId: params.userId, sourceId: source.id, platform: "linkedin", kind: "text", text: "LinkedIn post (placeholder)" }
    ],
  });

  return { outputs };
}
