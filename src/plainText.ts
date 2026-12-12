/**
 * Texto limpo para colar no TikTok, CapCut, WhatsApp ou notas:
 * tira a marcação do Markdown (**negrito**, *itálico*, ## títulos, `código`, ```blocos```)
 * mas mantém emojis, hashtags, listas e as quebras de linha.
 */
export function plainText(text: string): string {
  const parts = (text || "").replace(/\r\n/g, "\n").split("```");
  const out = parts.map((part, i) => {
    // Dentro de ``` fica só o conteúdo (sem a linguagem, ex.: "```txt").
    if (i % 2 === 1) return part.replace(/^\w*\n/, "").replace(/\n$/, "");
    return part
      .split("\n")
      .map((line) => {
        let l = line;
        l = l.replace(/^\s{0,3}#{1,6}\s+/, ""); // títulos "## Gancho" (hashtag "#fyp" não tem espaço)
        l = l.replace(/^\s{0,3}>\s?/, ""); // citação
        l = l.replace(/^(\s*)[*+]\s+/, "$1• "); // "* item" → "• item"
        if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) return ""; // linha separadora ---
        l = l.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1 ($2)"); // [texto](link)
        l = l.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/__([^_]+)__/g, "$1");
        l = l.replace(/(^|[^\p{L}\p{N}*])\*([^*\n]+)\*(?=$|[^\p{L}\p{N}*])/gu, "$1$2");
        l = l.replace(/`([^`]+)`/g, "$1");
        return l.replace(/\s+$/, "");
      })
      .join("\n");
  });
  return out.join("").replace(/\n{3,}/g, "\n\n").trim();
}
