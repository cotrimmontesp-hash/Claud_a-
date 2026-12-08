/**
 * Ajustes rápidos: botões que aparecem embaixo da última resposta da Nexa
 * e pedem uma nova versão dela com um toque (sem precisar digitar).
 */
export const FOLLOWUPS: { label: string; prompt: string }[] = [
  {
    label: "✂️ Mais curto",
    prompt:
      "Reescreva sua última resposta mais curta (mais ou menos metade do tamanho), mantendo o essencial e o mesmo formato. Responda só com a nova versão.",
  },
  {
    label: "🔥 Gancho mais forte",
    prompt:
      "Reescreva sua última resposta com um começo (gancho) muito mais forte, que prenda a atenção nos 2 primeiros segundos de um vídeo do TikTok. Mantenha o resto parecido. Responda só com a nova versão.",
  },
  {
    label: "🔄 Outra versão",
    prompt:
      "Faça uma versão diferente da sua última resposta, com outras palavras e outras ideias, mantendo o mesmo tema e o mesmo formato. Responda só com a nova versão.",
  },
];
