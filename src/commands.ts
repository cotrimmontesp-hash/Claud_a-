// Comandos rápidos: o usuário digita "/roteiro tema" e a Nexa recebe um pedido completo.

export type QuickCommand = {
  name: string;
  label: string;
  hint: string;
  build: (topic: string) => string;
};

const sobre = (t: string, padrao: string) => (t ? t : padrao);

export const COMMANDS: QuickCommand[] = [
  {
    name: "roteiro",
    label: "🎬 /roteiro",
    hint: "roteiro de TikTok de 30s",
    build: (t) =>
      `Crie um roteiro de TikTok de 30 segundos sobre: ${sobre(t, "uma curiosidade surpreendente")}. ` +
      "Comece com um gancho forte nos 2 primeiros segundos, divida em cenas com o texto falado e o que aparece na tela, e termine com uma chamada para seguir o perfil.",
  },
  {
    name: "legenda",
    label: "✍️ /legenda",
    hint: "legenda + hashtags",
    build: (t) =>
      `Escreva 3 opções de legenda curta e chamativa para um vídeo de TikTok sobre: ${sobre(t, "futebol")}. ` +
      "Cada uma com no máximo 150 caracteres, um emoji e de 4 a 6 hashtags relevantes em português.",
  },
  {
    name: "ideias",
    label: "💡 /ideias",
    hint: "10 ideias de vídeo",
    build: (t) =>
      `Me dê 10 ideias de vídeos para TikTok sobre: ${sobre(t, "futebol e curiosidades")}. ` +
      "Para cada ideia, escreva o título e o gancho de abertura em uma linha.",
  },
  {
    name: "gancho",
    label: "🪝 /gancho",
    hint: "5 ganchos de abertura",
    build: (t) =>
      `Crie 5 ganchos de abertura (frases para os 2 primeiros segundos) que prendam a atenção em um vídeo sobre: ${sobre(t, "uma curiosidade")}.`,
  },
  {
    name: "titulo",
    label: "🏷️ /titulo",
    hint: "títulos para a capa",
    build: (t) =>
      `Sugira 5 títulos curtos (até 6 palavras) para colocar na capa de um vídeo sobre: ${sobre(t, "futebol")}.`,
  },
  {
    name: "hashtags",
    label: "#️⃣ /hashtags",
    hint: "15 hashtags para o post",
    build: (t) =>
      `Liste 15 hashtags para um vídeo de TikTok sobre: ${sobre(t, "futebol")}. ` +
      "Misture 5 bem populares, 5 médias e 5 bem específicas do tema, a maioria em português. Coloque todas juntas em uma linha só, separadas por espaço, prontas para copiar.",
  },
  {
    name: "curiosidade",
    label: "🤯 /curiosidade",
    hint: "curiosidade pronta para narrar",
    build: (t) =>
      `Me conte uma curiosidade real e surpreendente sobre: ${sobre(t, "futebol")}. ` +
      "Escreva o texto pronto para eu narrar em um vídeo de até 40 segundos: comece com um gancho forte, explique de forma simples e termine com uma pergunta para o público comentar. Se não tiver certeza de que o fato é verdadeiro, avise.",
  },
  {
    name: "edit",
    label: "⚽ /edit",
    hint: "plano de edit de futebol",
    build: (t) =>
      `Monte um plano de edit de futebol para TikTok sobre: ${sobre(t, "um craque do futebol")}. ` +
      "Diga quais lances usar e em que ordem, o estilo de música (sem precisar ser uma música específica), onde colocar cortes na batida, efeitos e transições, e um texto curto para a tela.",
  },
  {
    name: "quiz",
    label: "❓ /quiz",
    hint: "quiz para o público responder",
    build: (t) =>
      `Crie um quiz para vídeo de TikTok sobre: ${sobre(t, "futebol")}, com 5 perguntas que ficam mais difíceis a cada uma. ` +
      "Para cada pergunta, dê 3 alternativas (A, B, C) e logo abaixo a resposta certa com uma explicação de uma linha. " +
      "Comece com um gancho tipo \"Só 1% acerta todas\" e termine pedindo para o público comentar quantas acertou. Use só fatos que você tem certeza.",
  },
  {
    name: "top5",
    label: "🏆 /top5",
    hint: "ranking top 5 para narrar",
    build: (t) =>
      `Monte um ranking TOP 5 para vídeo de TikTok sobre: ${sobre(t, "os gols mais bonitos da história")}. ` +
      "Conte do 5º para o 1º, com uma ou duas frases curtas de narração para cada posição, deixando o melhor para o final. " +
      "Comece com um gancho forte e termine perguntando ao público qual seria o top 1 dele. Se não tiver certeza de algum dado, avise.",
  },
  {
    name: "serie",
    label: "📺 /serie",
    hint: "série de vídeos em partes",
    build: (t) =>
      `Planeje uma série de 3 vídeos curtos de TikTok (Parte 1, Parte 2 e Parte 3) sobre: ${sobre(t, "curiosidades do futebol")}. ` +
      "Para cada parte, dê o título da capa, o gancho de abertura, os pontos principais em poucas linhas e um final que deixe o público curioso para a próxima parte " +
      "(ex.: \"Na Parte 2 eu conto…\"). Na última parte, termine pedindo para o público sugerir o tema da próxima série.",
  },
  {
    name: "responder",
    label: "💬 /responder",
    hint: "responder comentário do público",
    build: (t) =>
      `Um seguidor deixou este comentário no meu vídeo de TikTok: "${sobre(t, "Faz um vídeo sobre isso!")}". ` +
      "Escreva 3 opções de resposta curta, simpática e com personalidade (até 150 caracteres cada, pode ter um emoji) " +
      "e 1 ideia de vídeo-resposta a esse comentário com o gancho de abertura. Se o comentário for ofensivo, responda com educação e bom humor.",
  },
  {
    name: "comparar",
    label: "⚖️ /comparar",
    hint: "comparação X vs Y",
    build: (t) =>
      `Monte um vídeo de TikTok comparando: ${sobre(t, "Messi vs Cristiano Ronaldo")}. ` +
      "Comece com um gancho que provoque o público a escolher um lado, compare em 5 rodadas curtas (ex.: gols, títulos, dribles, momentos marcantes, curiosidade), " +
      "diga quem vence cada rodada em uma frase e termine pedindo para o público comentar quem ganha. Use só números e fatos que você tem certeza; se não tiver, avise.",
  },
  {
    name: "mito",
    label: "🧐 /mito",
    hint: "mito ou verdade? para narrar",
    build: (t) =>
      `Crie um vídeo de TikTok no formato "Mito ou verdade?" sobre: ${sobre(t, "futebol")}, com 5 afirmações que muita gente acredita. ` +
      "Para cada uma, escreva a afirmação, deixe uma pausa com \"Mito ou verdade?\" e depois a resposta com uma explicação curta de uma ou duas frases. " +
      "Misture mitos e verdades, comece com um gancho forte e termine pedindo para o público comentar qual mais surpreendeu. Use só fatos que você tem certeza.",
  },
  {
    name: "melhorar",
    label: "🛠️ /melhorar",
    hint: "cole seu roteiro e a Nexa melhora",
    build: (t) =>
      t
        ? `Melhore este roteiro de vídeo de TikTok que eu escrevi:\n\n"""\n${t}\n"""\n\n` +
          "Deixe o gancho dos 2 primeiros segundos mais forte, corte o que estiver sobrando para caber em até 40 segundos narrando, " +
          "use frases curtas e fáceis de falar e termine com uma chamada para o público comentar ou seguir. " +
          "Mostre primeiro o roteiro melhorado, pronto para narrar, e depois liste em até 3 tópicos curtos o que você mudou e por quê. Não invente fatos novos."
        : "Quero melhorar um roteiro de vídeo de TikTok. Me peça para colar o texto e diga em uma frase o que você vai fazer com ele (gancho mais forte, mais curto e fácil de narrar).",
  },
  {
    name: "tela",
    label: "🔤 /tela",
    hint: "textos curtos para a tela do vídeo",
    build: (t) =>
      `Transforme isto em textos para aparecer na tela de um vídeo de TikTok: ${sobre(t, "uma curiosidade sobre futebol")}. ` +
      "Divida em blocos de no máximo 6 palavras, um bloco por linha, na ordem em que aparecem no vídeo, sem numeração e sem hashtags. " +
      "Pode usar no máximo um emoji por bloco. O primeiro bloco deve ser um gancho que faça a pessoa parar de rolar a tela.",
  },
  {
    name: "semana",
    label: "📅 /semana",
    hint: "plano de posts para 7 dias",
    build: (t) =>
      `Monte um calendário de postagens de TikTok para os próximos 7 dias sobre: ${sobre(t, "edits de futebol e curiosidades")}. ` +
      "Para cada dia (Dia 1 a Dia 7), escreva numa linha só: o tipo de vídeo (edit, curiosidade, quiz, top 5, comparação…), o título, o gancho de abertura e um horário sugerido para postar. " +
      "Varie os formatos para o público não enjoar e termine com 1 dica curta para manter a constância.",
  },
  {
    name: "historia",
    label: "📖 /historia",
    hint: "história de superação para narrar",
    build: (t) =>
      `Conte a história de: ${sobre(t, "um jogador de futebol que superou muita coisa para chegar ao topo")}, em formato de vídeo de TikTok narrado de até 60 segundos. ` +
      "Comece com um gancho forte que já mostre o momento mais impressionante (ex.: \"Ele foi rejeitado por 5 clubes… e virou o melhor do mundo\"), " +
      "depois conte em ordem: o começo difícil, a virada e o auge, com frases curtas, uma por linha, prontas para narrar. " +
      "Termine com uma frase marcante e uma pergunta para o público comentar. Use só fatos que você tem certeza; se não tiver, avise.",
  },
  {
    name: "adivinhe",
    label: "🕵️ /adivinhe",
    hint: "adivinhe o jogador pelas pistas",
    build: (t) =>
      `Crie um vídeo de TikTok no formato "Adivinhe quem é?" em que a resposta é: ${sobre(t, "um jogador de futebol famoso (escolha você)")}. ` +
      "Comece com um gancho tipo \"Só quem entende de futebol acerta na primeira pista\", depois dê 5 pistas numeradas, da mais difícil para a mais fácil, uma por linha e curtas para narrar, " +
      "com a frase \"Já sabe quem é?\" entre as pistas 3 e 4. No final, revele a resposta em uma linha e peça para o público comentar em qual pista acertou. " +
      "Use só fatos que você tem certeza e não diga o nome antes da revelação.",
  },
  {
    name: "polemica",
    label: "🗣️ /polemica",
    hint: "debate que enche os comentários",
    build: (t) =>
      `Crie um vídeo de TikTok de até 30 segundos no formato "debate" sobre: ${sobre(t, "uma discussão clássica do futebol (escolha você)")}, feito para o público comentar muito. ` +
      "Comece com uma pergunta polêmica de gancho (ex.: \"Esse foi o maior erro da história da Copa?\"), depois dê 2 argumentos curtos de um lado e 2 do outro, uma frase por linha, prontas para narrar. " +
      "Termine pedindo para o público escolher um lado nos comentários (ex.: \"Comenta 1 ou 2\"). Seja respeitoso, sem ofender jogadores, times ou torcidas, e use só fatos que você tem certeza. " +
      "Na última linha, sugira 1 texto curto para fixar como comentário no vídeo.",
  },
  {
    name: "recordes",
    label: "📊 /recordes",
    hint: "recordes que ninguém vai quebrar",
    build: (t) =>
      `Crie um vídeo de TikTok de até 45 segundos no formato "Recordes que ninguém vai quebrar" sobre: ${sobre(t, "futebol")}. ` +
      "Comece com um gancho forte (ex.: \"O número 1 dessa lista parece mentira\"), depois apresente 5 recordes do 5º ao 1º, do menos ao mais impressionante, " +
      "cada um com o número em destaque e 1 ou 2 frases curtas para narrar, uma por linha, explicando por que é tão difícil de bater. " +
      "Termine perguntando qual recorde o público acha que nunca vai ser quebrado. Use só recordes e números que você tem certeza; se não tiver certeza de um número, não use.",
  },
  {
    name: "evolucao",
    label: "📈 /evolucao",
    hint: "linha do tempo ano a ano",
    build: (t) =>
      `Crie um vídeo de TikTok de até 45 segundos no formato "Evolução" (linha do tempo) de: ${sobre(t, "um jogador de futebol famoso (escolha você)")}. ` +
      "Comece com um gancho forte (ex.: \"Olha o que esse menino de 17 anos virou\"), depois mostre de 5 a 7 momentos em ordem, do mais antigo ao mais recente, " +
      "cada um numa linha começando com o ano ou a idade em destaque (ex.: \"2009 (17 anos):\") e 1 frase curta para narrar, mais, entre parênteses, a imagem ou clipe para mostrar nesse momento. " +
      "Termine com o momento atual e uma pergunta para o público comentar qual fase foi a melhor. Use só datas e fatos que você tem certeza; se não tiver certeza de um ano, não use.",
  },
  {
    name: "escalacao",
    label: "🧩 /escalacao",
    hint: "time ideal na formação 4-3-3",
    build: (t) =>
      `Monte um vídeo de TikTok de até 45 segundos no formato "Escalação ideal" (time dos sonhos) de: ${sobre(t, "todos os tempos do futebol brasileiro")}. ` +
      "Comece com um gancho forte (ex.: \"Duvido você discordar desse time\"), depois apresente os 11 titulares na formação 4-3-3, na ordem goleiro, defesa, meio e ataque, " +
      "um por linha, com a posição, o nome do jogador e 1 frase curta e empolgante para narrar dizendo por que ele está no time. " +
      "Depois diga o técnico em 1 linha. Termine pedindo para o público comentar quem tiraria do time e quem colocaria no lugar. " +
      "Use só jogadores reais que você tem certeza que combinam com o tema; não invente.",
  },
  {
    name: "fatos",
    label: "🧠 /fatos",
    hint: "3 fatos que você não sabia",
    build: (t) =>
      `Crie um vídeo de TikTok de até 40 segundos no formato "3 fatos que você não sabia sobre": ${sobre(t, "um jogador de futebol famoso (escolha você)")}. ` +
      "Comece com um gancho forte (ex.: \"O fato número 3 vai te deixar de boca aberta\"), depois apresente 3 fatos reais e pouco conhecidos, do menos ao mais surpreendente, " +
      "cada um começando com \"Fato 1:\", \"Fato 2:\" e \"Fato 3:\" e com 1 ou 2 frases curtas para narrar, uma por linha. " +
      "Termine perguntando ao público qual dos 3 ele já sabia e pedindo para seguir para mais fatos. Use só fatos que você tem certeza que são verdadeiros; se não tiver certeza, não use.",
  },
  {
    name: "porque",
    label: "❔ /porque",
    hint: "explica um \"por quê?\" em 30s",
    build: (t) =>
      `Crie um vídeo de TikTok de até 30 segundos que explique por que: ${sobre(t, "acontece algo curioso no futebol que muita gente não sabe (escolha você o tema)")}. ` +
      "Comece repetindo a pergunta como gancho (ex.: \"Você sabe por que...?\"), " +
      "depois explique a resposta de um jeito bem simples, em 4 a 6 frases curtas, uma por linha, prontas para narrar, com uma comparação do dia a dia para facilitar. " +
      "Termine com um fato extra surpreendente e uma pergunta para o público comentar. Use só explicações que você tem certeza que são verdadeiras; se houver dúvida ou mais de uma teoria, diga isso.",
  },
  {
    name: "desafio",
    label: "⏳ /desafio",
    hint: "desafio de 10 segundos",
    build: (t) =>
      `Crie um vídeo de TikTok de até 30 segundos no formato "Desafio dos 10 segundos" sobre: ${sobre(t, "futebol (escolha você um desafio divertido)")}. ` +
      "Comece com o desafio como gancho (ex.: \"Fale 5 jogadores que usaram a camisa 10 do Brasil em 10 segundos\"), " +
      "depois escreva a contagem para narrar com o cronômetro na tela (\"Valendo! 10, 9, 8...\" numa linha só), " +
      "em seguida revele as respostas, uma por linha, numeradas, cada uma com 1 frase curta para narrar, e no final mais 2 ou 3 respostas que também valiam. " +
      "Termine perguntando ao público quantas ele acertou e desafiando a marcar um amigo. Use só respostas que você tem certeza que estão certas.",
  },
];

const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Comandos que combinam com o que foi digitado (só enquanto a pessoa digita "/algo"). */
export function matchCommands(input: string): QuickCommand[] {
  const m = /^\/(\S*)$/.exec(input.trimStart());
  if (!m) return [];
  const typed = strip(m[1]);
  return COMMANDS.filter((c) => c.name.startsWith(typed));
}

/** Transforma "/roteiro tema" no pedido completo. Se não for comando, devolve o texto igual. */
export function expandCommand(text: string): string {
  const m = /^\/(\S+)\s*([\s\S]*)$/.exec(text.trim());
  if (!m) return text;
  const cmd = COMMANDS.find((c) => c.name === strip(m[1]));
  return cmd ? cmd.build(m[2].trim()) : text;
}
