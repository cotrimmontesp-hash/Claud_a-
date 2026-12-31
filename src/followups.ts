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
  {
    label: "🎞️ Que imagens usar",
    prompt:
      "Para a sua última resposta, monte uma lista de cenas para eu montar o vídeo: para cada frase ou trecho falado (na ordem, um por linha), diga em poucas palavras qual imagem ou clipe mostrar na tela e 2 ou 3 palavras para eu pesquisar esse material (em português e em inglês, para achar em bancos grátis como Pexels e Pixabay ou em lances do jogo). Termine com 1 dica de transição. Responda só com a lista.",
  },
  {
    label: "➡️ Parte 2",
    prompt:
      "Crie a continuação da sua última resposta como a próxima parte de uma série de vídeos do TikTok (se ela já for uma Parte, faça a seguinte). Comece relembrando a parte anterior em 1 frase curta (ex.: \"Na parte 1 você viu que…\"), traga informações novas sem repetir o que já foi dito, no mesmo formato e mais ou menos o mesmo tamanho, frases curtas, uma por linha, prontas para narrar. Termine com um gancho que deixe o público querendo a próxima parte (ex.: \"Segue para não perder a parte 3\"). Use só fatos que você tem certeza. Responda só com a nova parte.",
  },
  {
    label: "🇺🇸 Em inglês",
    prompt:
      "Adapte sua última resposta para o inglês, para eu postar para o público gringo do TikTok: não traduza palavra por palavra, use inglês natural e simples de narrar, mantenha o mesmo formato, o mesmo tamanho e uma frase por linha. Se tiver hashtags, troque por hashtags populares em inglês. No final, numa linha separada começando com \"🇧🇷 Pronúncia difícil:\", liste até 3 palavras do texto que costumam ser difíceis de pronunciar, com a pronúncia aproximada em português (ex.: \"through = thru\"). Responda só com a versão em inglês e essa linha.",
  },
  {
    label: "🖼️ Texto da capa",
    prompt:
      "Com base na sua última resposta, crie 3 opções de texto para a capa (thumbnail) do vídeo do TikTok: cada uma com no máximo 5 palavras, bem chamativa e que dê curiosidade sem entregar a resposta, uma por linha, numeradas. Em cada opção, diga entre parênteses qual palavra destacar em outra cor e 1 emoji que combina. No final, diga em 1 linha qual das 3 você usaria e por quê. Responda só com isso.",
  },
  {
    label: "🧐 Conferir fatos",
    prompt:
      "Revise os fatos da sua última resposta antes de eu postar o vídeo: liste cada fato, número, data ou nome citado, um por linha, marcando ✅ se você tem certeza, ⚠️ se tem dúvida (diga por quê) ou ❌ se está errado (com a informação certa). Depois, se algo estiver ⚠️ ou ❌, escreva a versão corrigida da resposta, no mesmo formato, trocando ou tirando o que não for confiável. Se estiver tudo ✅, diga em 1 linha que pode postar. Não invente fontes. Responda só com isso.",
  },
  {
    label: "💬 Comentário fixado",
    prompt:
      "Com base na sua última resposta, crie 3 opções de comentário para eu fixar no meu próprio vídeo do TikTok e puxar conversa: cada uma com no máximo 100 caracteres, 1 emoji e terminando com uma pergunta fácil de responder (ex.: \"Quem você colocaria no lugar? 👇\"), uma por linha, numeradas. Depois, escreva 2 respostas curtas e simpáticas que eu posso usar para responder os comentários de quem discordar. Não use hashtags. Responda só com isso.",
  },
  {
    label: "🎯 Nota do vídeo",
    prompt:
      "Avalie sua última resposta como se fosse um vídeo de TikTok antes de postar: dê uma nota de 0 a 10 para cada item, um por linha, com 1 frase explicando: Gancho (prende nos 2 primeiros segundos?), Ritmo (frases curtas, sem enrolação?), Curiosidade (dá vontade de ver até o fim?) e Final (pede para comentar, seguir ou ver a parte 2?). Depois dê a nota geral, diga em até 3 linhas o que mais precisa melhorar e, se a nota geral for menor que 9, escreva a versão melhorada no mesmo formato e mais ou menos o mesmo tamanho. Seja sincero, sem elogiar à toa. Responda só com isso.",
  },
];
