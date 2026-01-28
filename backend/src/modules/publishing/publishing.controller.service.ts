import { prisma } from "../../db/prisma";

export async function publishOutput(params: { userId: string; outputId: string; platform: any }) {
  const output = await prisma.generatedOutput.findFirst({
    where: { id: params.outputId, userId: params.userId },
  });
  if (!output) throw new Error("Output not found");

  // For now: log as success (so your app flow works).
  // Next step: call real platform services (Meta/TikTok/X/LinkedIn).
  const history = await prisma.publishHistory.create({
    data: {
      outputId: output.id,
      status: "success",
      platformPostId: `dev_${Date.now()}`,
      responseJson: { note: "Connected publisher not implemented yet." },
    },
  });

  return { success: true, platformPostId: history.platformPostId };
}
