/**
 * Gerenciador de janelas do augustOS (roda no navegador).
 *
 * Desktop (≥1024px):
 * - arrasta pela barra de título, clique traz a janela para frente;
 * - × fecha, — minimiza para o dock, □ maximiza (duplo clique na barra também);
 * - janelas abertas, minimizadas e posições ficam salvas no localStorage;
 * - "Janelas › Organizar" volta tudo ao layout original.
 * Celular: as janelas abrem em tela cheia pelo #id da URL (CSS :target), sem script.
 */
// v2: layout novo com a janela Stack (quem tinha o layout antigo salvo começa do novo)
const CHAVE = 'augustOS:janelas:v2';
const DESKTOP = '(min-width: 1024px)';
const TOPO = 34; // altura da barra de menu

interface Estado {
  aberta: boolean;
  min?: boolean;
  max?: boolean;
  x?: number;
  y?: number;
}
type Salvo = Record<string, Estado>;

const ler = (): Salvo => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? '{}');
  } catch {
    return {};
  }
};

export function iniciarJanelas() {
  const desktop = matchMedia(DESKTOP);
  const janelas = Array.from(document.querySelectorAll<HTMLElement>('[data-janela]'));
  const porId = (id: string) => janelas.find((j) => j.dataset.janela === id);
  const deCasa = (j: HTMLElement) => !j.dataset.pagina; // janelas da home (as de página não são salvas)

  // Ordem de empilhamento: o último da lista fica na frente
  let pilha = janelas.slice();

  const salvar = () => {
    const estado: Salvo = {};
    for (const j of janelas.filter(deCasa)) {
      const e: Estado = { aberta: j.dataset.aberta === 'true' };
      if (j.dataset.min === 'true') e.min = true;
      if (j.dataset.max === 'true') e.max = true;
      if (j.dataset.movida) {
        e.x = parseFloat(j.style.getPropertyValue('--x'));
        e.y = parseFloat(j.style.getPropertyValue('--y'));
      }
      estado[j.dataset.janela!] = e;
    }
    // Guarda a ordem na própria lista (a primeira é a de trás)
    const ordenado: Salvo = {};
    pilha.filter(deCasa).forEach((j) => (ordenado[j.dataset.janela!] = estado[j.dataset.janela!]));
    try {
      localStorage.setItem(CHAVE, JSON.stringify(ordenado));
    } catch {
      /* modo privado: não salva, tudo bem */
    }
  };

  const atualizarDock = () => {
    document.querySelectorAll<HTMLElement>('[data-dock]').forEach((item) => {
      const j = porId(item.dataset.dock!);
      const aberto = j && j.dataset.aberta === 'true';
      item.toggleAttribute('data-aberto', !!aberto);
    });
  };

  const empilhar = () => {
    const visiveis = pilha.filter((j) => j.dataset.aberta === 'true' && j.dataset.min !== 'true');
    pilha.forEach((j, i) => {
      j.style.zIndex = String(10 + i);
      j.dataset.ativa = 'false';
    });
    const topo = visiveis.at(-1);
    if (topo) topo.dataset.ativa = 'true';
  };

  const focar = (j: HTMLElement) => {
    pilha = pilha.filter((x) => x !== j).concat(j);
    empilhar();
  };

  /** Mantém a janela dentro da tela (sempre sobra um pedaço para arrastar de volta). */
  const limitar = (j: HTMLElement, x: number, y: number) => {
    const w = j.offsetWidth;
    const maxX = innerWidth - 120;
    const minX = 120 - w;
    const maxY = innerHeight - 120;
    return { x: Math.min(maxX, Math.max(minX, x)), y: Math.min(maxY, Math.max(TOPO + 4, y)) };
  };

  const posicionar = (j: HTMLElement, x: number, y: number) => {
    const p = limitar(j, x, y);
    j.style.setProperty('--x', `${Math.round(p.x)}px`);
    j.style.setProperty('--y', `${Math.round(p.y)}px`);
    j.dataset.movida = 'true';
  };

  const abrir = (j: HTMLElement) => {
    const estavaFechada = j.dataset.aberta !== 'true' || j.dataset.min === 'true';
    j.dataset.aberta = 'true';
    j.dataset.min = 'false';
    if (estavaFechada) {
      j.toggleAttribute('data-abrindo', true);
      setTimeout(() => j.removeAttribute('data-abrindo'), 220);
    }
    focar(j);
    atualizarDock();
    salvar();
  };

  /**
   * Janela de página (currículo, projetos, case): no desktop ela só fecha, e o endereço
   * volta para "/" — o resto da área de trabalho continua como estava, como num sistema.
   * No celular não há área de trabalho, então volta para a tela inicial.
   */
  const fecharPagina = (j: HTMLElement) => {
    if (!desktop.matches) return void (location.href = '/');
    j.dataset.aberta = 'false';
    history.replaceState(null, '', '/');
    document.title = document.body.dataset.tituloInicio ?? document.title;
    empilhar();
    atualizarDock();
  };

  const acoes: Record<string, (j: HTMLElement) => void> = {
    fechar(j) {
      if (j.dataset.pagina) return fecharPagina(j);
      j.dataset.aberta = 'false';
      j.dataset.max = 'false';
      empilhar();
      atualizarDock();
      salvar();
    },
    minimizar(j) {
      if (j.dataset.pagina) return fecharPagina(j);
      j.dataset.min = 'true';
      empilhar();
      atualizarDock();
      salvar();
    },
    maximizar(j) {
      j.dataset.max = j.dataset.max === 'true' ? 'false' : 'true';
      focar(j);
      salvar();
    },
  };

  // ---------- Estado inicial ----------
  const salvo = ler();
  if (desktop.matches) {
    const ordem = Object.keys(salvo);
    for (const j of janelas.filter(deCasa)) {
      const e = salvo[j.dataset.janela!];
      if (!e) continue;
      j.dataset.aberta = String(e.aberta);
      j.dataset.min = String(!!e.min);
      j.dataset.max = String(!!e.max);
      if (e.x != null && e.y != null) posicionar(j, e.x, e.y);
    }
    pilha.sort((a, b) => ordem.indexOf(a.dataset.janela!) - ordem.indexOf(b.dataset.janela!));
  }
  // A janela da página aberta (currículo, case…) sempre começa na frente
  pilha = pilha.filter(deCasa).concat(pilha.filter((j) => !deCasa(j)));
  empilhar();
  atualizarDock();

  // Link com #id (ex.: /#certificados vindo de outra página) abre a janela
  const abrirPeloHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const j = id && porId(id);
    if (!j || !desktop.matches) return;
    abrir(j);
    history.replaceState(null, '', location.pathname);
  };
  abrirPeloHash();
  addEventListener('hashchange', abrirPeloHash);

  // ---------- Cliques ----------
  document.addEventListener('click', (e) => {
    const alvo = e.target as HTMLElement;

    // Abrir app (ícones, dock, menu Janelas). Sem a janela nesta página, segue o link para a home.
    const abridor = alvo.closest<HTMLElement>('[data-abrir]');
    if (abridor && desktop.matches) {
      const j = porId(abridor.dataset.abrir!);
      if (j) {
        e.preventDefault();
        // Clicar no dock numa janela que já está na frente minimiza, como no macOS
        if (abridor.hasAttribute('data-dock') && j.dataset.ativa === 'true' && j.dataset.aberta === 'true') {
          acoes.minimizar(j);
        } else abrir(j);
      }
      return;
    }

    const botao = alvo.closest<HTMLElement>('[data-acao]');
    const janela = alvo.closest<HTMLElement>('[data-janela]');
    if (botao && janela) {
      acoes[botao.dataset.acao!]?.(janela);
      return;
    }

    if (alvo.closest('[data-organizar]')) {
      localStorage.removeItem(CHAVE);
      for (const j of janelas) {
        j.style.setProperty('--x', j.style.getPropertyValue('--x0'));
        j.style.setProperty('--y', j.style.getPropertyValue('--y0'));
        delete j.dataset.movida;
        j.dataset.min = 'false';
        j.dataset.max = 'false';
        if (deCasa(j)) j.dataset.aberta = j.dataset.padraoAberta ?? 'true';
      }
      pilha = janelas.slice();
      empilhar();
      atualizarDock();
      return;
    }

    if (alvo.closest('[data-minimizar-todas]')) {
      janelas.filter(deCasa).forEach((j) => j.dataset.aberta === 'true' && (j.dataset.min = 'true'));
      empilhar();
      atualizarDock();
      salvar();
    }
  });

  // Clicar em qualquer lugar da janela a traz para frente
  document.addEventListener('pointerdown', (e) => {
    const j = (e.target as HTMLElement).closest<HTMLElement>('[data-janela]');
    if (j && desktop.matches && j.dataset.ativa !== 'true') focar(j);
  });

  // Duplo clique na barra maximiza
  document.addEventListener('dblclick', (e) => {
    const alvo = e.target as HTMLElement;
    const barra = alvo.closest('[data-barra]');
    if (!barra || alvo.closest('button, a') || !desktop.matches) return;
    acoes.maximizar(barra.closest<HTMLElement>('[data-janela]')!);
  });

  // ---------- Arrastar pela barra de título ----------
  document.addEventListener('pointerdown', (e) => {
    const alvo = e.target as HTMLElement;
    const barra = alvo.closest<HTMLElement>('[data-barra]');
    if (!barra || e.button !== 0 || !desktop.matches || alvo.closest('button, a')) return;
    const j = barra.closest<HTMLElement>('[data-janela]')!;
    if (j.dataset.max === 'true') return;

    const r = j.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    let moveu = false;
    barra.setPointerCapture(e.pointerId);

    const mover = (ev: PointerEvent) => {
      if (!moveu) {
        moveu = true;
        j.toggleAttribute('data-arrastando', true);
      }
      posicionar(j, ev.clientX - dx, ev.clientY - dy);
    };
    const soltar = () => {
      barra.removeEventListener('pointermove', mover);
      barra.removeEventListener('pointerup', soltar);
      barra.removeEventListener('pointercancel', soltar);
      j.removeAttribute('data-arrastando');
      if (moveu) salvar();
    };
    barra.addEventListener('pointermove', mover);
    barra.addEventListener('pointerup', soltar);
    barra.addEventListener('pointercancel', soltar);
  });

  // Se a tela diminuir, puxa de volta as janelas que ficaram para fora
  addEventListener('resize', () => {
    if (!desktop.matches) return;
    janelas.forEach(
      (j) => j.dataset.movida && posicionar(j, parseFloat(j.style.getPropertyValue('--x')), parseFloat(j.style.getPropertyValue('--y'))),
    );
  });
}
