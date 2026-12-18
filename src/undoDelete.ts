import type { Conversation } from "./storage";

/** Quanto tempo o botão "↩️ Desfazer" fica na tela depois de apagar uma conversa. */
export const UNDO_MS = 8000;

/** Conversa que acabou de ser apagada (guardada só enquanto dá para desfazer). */
export type DeletedConv = {
  conv: Conversation;
  /** Posição que ela tinha na lista. */
  index: number;
  /** Se ela estava aberta, qual conversa ficou aberta no lugar dela. */
  wasOpen: boolean;
  fallbackId: string | null;
};

/** Devolve a conversa apagada para o mesmo lugar da lista (sem duplicar). */
export function restoreConversation(convs: Conversation[], d: DeletedConv): Conversation[] {
  if (convs.some((c) => c.id === d.conv.id)) return convs;
  const i = Math.min(d.index, convs.length);
  return [...convs.slice(0, i), d.conv, ...convs.slice(i)];
}
