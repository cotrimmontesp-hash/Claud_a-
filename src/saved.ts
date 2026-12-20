import type { Conversation } from "./storage";
import { plainText } from "./plainText";

/** ⭐ Uma resposta guardada, com o lugar onde ela está. */
export type SavedItem = {
  convId: string;
  index: number;
  convTitle: string;
  /** texto limpo (sem ** e ##), pronto para copiar */
  text: string;
  savedAt: number;
};

/** A conversa tem alguma resposta guardada? (essas nunca são descartadas) */
export function hasSaved(c: Conversation): boolean {
  return c.messages.some((m) => !!m.savedAt);
}

/** Todas as respostas guardadas, da mais nova para a mais antiga. */
export function listSaved(convs: Conversation[]): SavedItem[] {
  const out: SavedItem[] = [];
  for (const c of convs) {
    c.messages.forEach((m, index) => {
      if (m.role !== "assistant" || !m.savedAt) return;
      out.push({
        convId: c.id,
        index,
        convTitle: c.title || "Nova conversa",
        text: plainText(m.content),
        savedAt: m.savedAt,
      });
    });
  }
  return out.sort((a, b) => b.savedAt - a.savedAt);
}

/** Guarda ou tira dos guardados uma resposta. */
export function toggleSaved(convs: Conversation[], convId: string, index: number, now: number): Conversation[] {
  return convs.map((c) => {
    if (c.id !== convId || c.messages[index]?.role !== "assistant") return c;
    return {
      ...c,
      messages: c.messages.map((m, i) => {
        if (i !== index) return m;
        const { savedAt, ...rest } = m;
        return savedAt ? rest : { ...rest, savedAt: now };
      }),
    };
  });
}
