/**
 * Transforma o erro técnico de quando a Nexa não consegue responder
 * numa mensagem clara, com uma dica do que fazer.
 */
export type FriendlyError = { title: string; tip: string };

export function friendlyError(raw: string | undefined | null): FriendlyError {
  const msg = (raw || "").trim();
  const low = msg.toLowerCase();

  if (
    /network request failed|failed to fetch|networkerror|load failed|unknownhost|unable to resolve host|internet|offline|econnrefused|enotfound|socket/.test(low)
  ) {
    return {
      title: "📶 Sem conexão com a internet.",
      tip: "Confira o Wi-Fi ou os dados móveis e toque em 🔁 Tentar de novo. Seu pedido não se perdeu.",
    };
  }
  if (/limite de uso|429|quota|rate limit|resource_exhausted|too many/.test(low)) {
    return {
      title: "⏳ O limite grátis da IA estourou por agora.",
      tip: "É só esperar cerca de 1 minuto e tocar em 🔁 Tentar de novo. Pedidos menores (ou o modo ⚡ Rápida) gastam menos.",
    };
  }
  if (/504|timeout|timed out|demorou/.test(low)) {
    return {
      title: "🐢 A IA demorou ou falhou desta vez.",
      tip: "Toque em 🔁 Tentar de novo. Se continuar, peça algo mais curto ou mande um vídeo menor.",
    };
  }
  if (/ainda não foi ativada|sem credencial/.test(low)) {
    return {
      title: "🔧 A IA do servidor está fora do ar.",
      tip: "Não é nada no seu celular. Tente de novo mais tarde.",
    };
  }
  return {
    title: `Ops, não consegui responder agora${msg ? ` (${msg})` : ""}.`,
    tip: "Toque em 🔁 Tentar de novo.",
  };
}
