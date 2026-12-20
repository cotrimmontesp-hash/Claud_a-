import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import type { SavedItem } from "./saved";
import { colors } from "./theme";

/** ⭐ Lista das respostas guardadas (aparece no menu lateral). */
export default function SavedList({
  items,
  onOpen,
  onRemove,
}: {
  items: SavedItem[];
  onOpen: (item: SavedItem) => void;
  onRemove: (item: SavedItem) => void;
}) {
  const [copied, setCopied] = useState("");
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 8 }}>
      {!items.length && (
        <Text style={s.empty}>Nada guardado ainda. Toque em “☆ Guardar” embaixo de uma resposta para ela aparecer aqui.</Text>
      )}
      {items.map((it) => {
        const key = `${it.convId}:${it.index}`;
        return (
          <View key={key} style={s.card}>
            <Pressable onPress={() => onOpen(it)} accessibilityRole="button" accessibilityLabel="Abrir na conversa">
              <Text style={s.title} numberOfLines={1}>{it.convTitle}</Text>
              <Text style={s.text} numberOfLines={4}>{it.text.replace(/\s+/g, " ").slice(0, 300)}</Text>
            </Pressable>
            <View style={s.row}>
              <Pressable
                hitSlop={6}
                style={s.btn}
                accessibilityRole="button"
                onPress={async () => {
                  await Clipboard.setStringAsync(it.text);
                  setCopied(key);
                  setTimeout(() => setCopied((k) => (k === key ? "" : k)), 1500);
                }}
              >
                <Text style={s.btnText}>{copied === key ? "✅ Copiado" : "📋 Copiar"}</Text>
              </Pressable>
              <Pressable hitSlop={6} style={s.btn} accessibilityRole="button" onPress={() => onRemove(it)}>
                <Text style={s.btnText}>✕ Tirar</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  empty: { color: colors.muted, fontSize: 13, lineHeight: 19, padding: 10 },
  card: { backgroundColor: colors.panel2, borderRadius: 10, padding: 10, gap: 8 },
  title: { color: colors.muted, fontSize: 12, marginBottom: 4 },
  text: { color: colors.text, fontSize: 13, lineHeight: 18 },
  row: { flexDirection: "row", gap: 6 },
  btn: { backgroundColor: colors.panel, borderRadius: 8, paddingVertical: 5, paddingHorizontal: 9 },
  btnText: { color: colors.muted, fontSize: 12 },
});
