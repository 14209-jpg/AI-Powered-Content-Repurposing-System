import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, Alert } from "react-native";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { generateFromUrl, publishNow } from "../api/repurpose.api";
import { OutputCard } from "../components/OutputCard";
import type { GeneratedOutput } from "../../../core/types/content";

const UrlSchema = z.string().url();

export default function CreateScreen() {
  const [url, setUrl] = useState("");
  const [outputs, setOutputs] = useState<GeneratedOutput[]>([]);
  const [publishingId, setPublishingId] = useState<string | null>(null);

  const generateMutation = useMutation({
    mutationFn: async () => {
      const parsed = UrlSchema.safeParse(url.trim());
      if (!parsed.success) throw new Error("Please enter a valid URL.");
      return generateFromUrl(parsed.data);
    },
    onSuccess: (data) => setOutputs(data.outputs ?? []),
    onError: (e: any) => Alert.alert("Generate failed", e?.message ?? "Unknown error"),
  });

  const publishMutation = useMutation({
    mutationFn: async (p: { outputId: string; platform: any }) => publishNow(p),
    onError: (e: any) => Alert.alert("Publish failed", e?.message ?? "Unknown error"),
  });

  const canGenerate = useMemo(() => url.trim().length > 0 && !generateMutation.isPending, [url, generateMutation.isPending]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>Create from Article Link</Text>

      <TextInput
        value={url}
        onChangeText={setUrl}
        placeholder="https://example.com/article"
        autoCapitalize="none"
        style={{
          marginTop: 12,
          borderWidth: 1,
          borderColor: "#ddd",
          padding: 12,
          borderRadius: 10,
        }}
      />

      <Pressable
        onPress={() => generateMutation.mutate()}
        disabled={!canGenerate}
        style={{
          marginTop: 12,
          backgroundColor: canGenerate ? "#111" : "#999",
          padding: 12,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white" }}>
          {generateMutation.isPending ? "Generating..." : "Generate outputs"}
        </Text>
      </Pressable>

      <View style={{ marginTop: 16 }}>
        {outputs.length ? (
          <Text style={{ fontWeight: "700" }}>Generated Outputs</Text>
        ) : (
          <Text style={{ color: "#666" }}>No outputs yet. Generate to see results.</Text>
        )}

        {outputs.map((o) => (
          <OutputCard
            key={o.id}
            output={o}
            publishing={publishingId === o.id && publishMutation.isPending}
            onPublish={async () => {
              try {
                setPublishingId(o.id);
                const res = await publishMutation.mutateAsync({ outputId: o.id, platform: o.platform });
                Alert.alert("Posted", res.platformPostId ? `Post ID: ${res.platformPostId}` : "Success");
              } finally {
                setPublishingId(null);
              }
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
}
