// app/(tabs)/index.tsx
import React from "react";
import { View, Text } from "react-native";

export default function HomeTab() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>AI Content Repurposer</Text>
      <Text style={{ marginTop: 8 }}>
        Go to Create tab → paste an article link → generate outputs → post per platform.
      </Text>
    </View>
  );
}
