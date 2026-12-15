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
  {
    label: "🎬 Virar roteiro",
    prompt:
      "Transforme sua última resposta em um roteiro de TikTok de até 30 segundos: gancho forte nos 2 primeiros segundos, cenas curtas com o texto falado e o que aparece na tela, e final chamando para seguir o perfil. Se a resposta tiver várias ideias, use a melhor delas. Responda só com o roteiro.",
  },
  {
    label: "✍️ Legenda pronta",
    prompt:
      "Com base na sua última resposta, escreva 1 legenda curta e chamativa para o post do TikTok (até 150 caracteres, com 1 emoji) e, na linha de baixo, de 5 a 8 hashtags em português separadas por espaço. Responda só com a legenda e as hashtags.",
  },
  {
    label: "⏱️ Caber em 15s",
    prompt:
      "Reescreva sua última resposta para caber em um vídeo de TikTok de 15 segundos narrado: no máximo 35 palavras faladas, com gancho na primeira frase e frases curtas, uma por linha. Se tiver legenda ou hashtags, deixe só no final. Responda só com a nova versão.",
  },
  {
    label: "😂 Mais engraçado",
    prompt:
      "Reescreva sua última resposta com mais humor: uma ou duas piadas leves ou comparações engraçadas, linguagem descontraída de TikTok brasileiro, sem ofender ninguém e sem mudar os fatos. Mantenha o mesmo tema, o mesmo formato e mais ou menos o mesmo tamanho. Responda só com a nova versão.",
  },
];
