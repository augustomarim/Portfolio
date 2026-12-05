/**
 * Apps do augustOS: cada seção do portfólio é um app (ícone na área de trabalho,
 * no dock e na tela inicial do celular). O id é também o id da janela na home
 * (ex.: /#projetos abre a janela Projetos.app).
 */
export type IconeApp =
  | 'pasta'
  | 'documento'
  | 'maleta'
  | 'capelo'
  | 'medalha'
  | 'email'
  | 'terminal'
  | 'camadas';

export interface App {
  id: string;
  rotulo: string;
  icone: IconeApp;
  /** Cor do tile */
  cor: string;
  /** Cor do ícone (escura em tiles claros, para ter contraste) */
  corIcone: string;
  /** Link próprio (quando o app é uma página, não uma janela da home) */
  href?: string;
}

const branco = '#ffffff';
const escuro = '#1b1724';

export const apps: Record<string, App> = {
  projetos: { id: 'projetos', rotulo: 'Projetos', icone: 'pasta', cor: '#7c5cff', corIcone: branco },
  sobre: { id: 'sobre', rotulo: 'sobre.txt', icone: 'documento', cor: '#e9e4d6', corIcone: escuro },
  experiencia: { id: 'experiencia', rotulo: 'Experiência', icone: 'maleta', cor: '#f0a04b', corIcone: branco },
  formacao: { id: 'formacao', rotulo: 'Formação', icone: 'capelo', cor: '#4aa3ff', corIcone: branco },
  certificados: { id: 'certificados', rotulo: 'Certificados', icone: 'medalha', cor: '#b8f35d', corIcone: escuro },
  curriculo: { id: 'curriculo', rotulo: 'Currículo.pdf', icone: 'documento', cor: '#ff6b81', corIcone: branco, href: '/curriculo' },
  contato: { id: 'contato', rotulo: 'Contato', icone: 'email', cor: '#3fd0c9', corIcone: branco },
  stack: { id: 'stack', rotulo: 'Stack', icone: 'camadas', cor: '#e86bd0', corIcone: branco },
  terminal: { id: 'terminal', rotulo: 'Terminal', icone: 'terminal', cor: '#2a2638', corIcone: '#b8f35d' },
};

export const hrefApp = (a: App) => a.href ?? `/#${a.id}`;

/** Ícones da área de trabalho (desktop), de cima para baixo */
export const iconesMesa = ['projetos', 'stack', 'sobre', 'experiencia', 'formacao', 'certificados', 'curriculo', 'contato'].map((id) => apps[id]);
/** Apps do dock (desktop) */
export const appsDock = ['projetos', 'terminal', 'stack', 'sobre', 'experiencia', 'formacao', 'certificados', 'contato'].map((id) => apps[id]);
/** Grade da tela inicial do celular */
export const appsCelular = ['projetos', 'stack', 'sobre', 'experiencia', 'formacao', 'certificados', 'curriculo', 'contato', 'terminal'].map((id) => apps[id]);
