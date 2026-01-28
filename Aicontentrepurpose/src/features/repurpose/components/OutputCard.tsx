import React from "react";
import { View, Text, Pressable, Linking } from "react-native";
import type { GeneratedOutput } from "../../../core/types/content";

export function OutputCard({
  output,
  onPublish,
  publishing,
}: {
  output: GeneratedOutput;
  onPublish: () => void;
  publishing?: boolean;
}) {
  return (
    <View style={{ borderWidth: 1, borderColor: "#ddd", padding: 12, borderRadius: 10, marginTop: 10 }}>
      <Text style={{ fontWeight: "700" }}>
        {output.platform.toUpperCase()} • {output.kind.toUpperCase()}
      </Text>

      {output.text ? (
        <Text style={{ marginTop: 8 }}>{output.text}</Text>
      ) : null}

      {output.mediaUrl ? (
        <Pressable onPress={() => Linking.openURL(output.mediaUrl!)}>
          <Text style={{ marginTop: 8, color: "#2563eb" }}>Open media</Text>
        </Pressable>
      ) : null}

      <Pressable
        onPress={onPublish}
        disabled={publishing}
        style={{
          marginTop: 12,
          backgroundColor: publishing ? "#999" : "#111",
          padding: 10,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white" }}>{publishing ? "Publishing..." : "Post now"}</Text>
      </Pressable>
    </View>
  );
}
