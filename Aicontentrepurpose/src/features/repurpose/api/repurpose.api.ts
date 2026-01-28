import { api } from "../../../core/api/axios";
import { endpoints } from "../../../core/api/endpoints";
import type { GeneratedOutput, Platform } from "../../../core/types/content";

export async function generateFromUrl(inputUrl: string) {
  // expected backend response: { outputs: GeneratedOutput[] }
  const res = await api.post(endpoints.repurpose.generate, { inputUrl });
  return res.data as { outputs: GeneratedOutput[] };
}

export async function publishNow(params: {
  outputId: string;
  platform: Platform;
}) {
  // expected backend response: { success: boolean, platformPostId?: string }
  const res = await api.post(endpoints.repurpose.publish, params);
  return res.data as { success: boolean; platformPostId?: string };
}
