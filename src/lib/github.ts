/**
 * Busca as contribuições públicas do GitHub no momento do build.
 * Usa a API pública github-contributions-api.jogruber.de (sem token).
 * Se falhar ou se o usuário não estiver configurado, retorna null
 * e o card mostra uma grade de exemplo.
 */
export interface Contribuicoes {
  total: number;
  /** Nível de 0 a 4 de cada dia, do mais antigo ao mais recente */
  niveis: number[];
  diaSemana: number;
}

const cache = new Map<string, Promise<Contribuicoes | null>>();

/** Uma busca por build, mesmo que vários componentes peçam os dados. */
export function buscarContribuicoes(usuario: string): Promise<Contribuicoes | null> {
  if (!cache.has(usuario)) cache.set(usuario, buscar(usuario));
  return cache.get(usuario)!;
}

async function buscar(usuario: string): Promise<Contribuicoes | null> {
  if (!usuario) return null;
  try {
    const resposta = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(usuario)}?y=last`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!resposta.ok) {
      console.warn(`[github] resposta ${resposta.status} ao buscar contribuições`);
      return null;
    }
    const json = (await resposta.json()) as {
      total?: Record<string, number>;
      contributions?: { count: number; level: number; date: string }[];
    };
    const hoje = new Date().toISOString().slice(0, 10);
    const dias = (json.contributions ?? []).filter((d) => d.date <= hoje);
    const total = json.total?.lastYear ?? dias.reduce((s, d) => s + d.count, 0);
    // Dia da semana do último dia (0 = domingo), para alinhar a grade como no GitHub
    const ultimo = dias.at(-1)?.date;
    const diaSemana = ultimo ? new Date(ultimo + 'T00:00:00Z').getUTCDay() : 6;
    return { total, niveis: dias.map((d) => d.level), diaSemana };
  } catch (erro) {
    console.warn('[github] não foi possível buscar contribuições:', erro);
    return null;
  }
}

/** Grade de exemplo, determinística, para quando não há dados reais. */
export function niveisExemplo(quantidade: number) {
  let semente = 7;
  return Array.from({ length: quantidade }, () => {
    semente = (semente * 9301 + 49297) % 233280;
    const x = semente / 233280;
    return x < 0.35 ? 0 : x < 0.6 ? 1 : x < 0.85 ? 2 : 4;
  });
}
