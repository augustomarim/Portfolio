import { getCollection } from 'astro:content';
import fs from 'node:fs';
import path from 'node:path';

/** Rascunhos (rascunho: true) só aparecem em `npm run dev`. */
export const mostrarRascunhos = import.meta.env.DEV;

export async function projetosPublicados() {
  const todos = await getCollection('projetos', ({ data }) => mostrarRascunhos || !data.rascunho);
  return todos.sort(
    (a, b) => a.data.ordem - b.data.ordem || b.data.data.valueOf() - a.data.data.valueOf(),
  );
}

export async function projetosDestaque() {
  return (await projetosPublicados()).filter((p) => p.data.destaque);
}

export async function cursosPublicados() {
  const todos = await getCollection('cursos', ({ data }) => mostrarRascunhos || !data.rascunho);
  return todos.sort((a, b) => (b.data.ano ?? 0) - (a.data.ano ?? 0) || (b.data.mes ?? 0) - (a.data.mes ?? 0));
}

export async function experiencias() {
  return (await getCollection('experiencia')).sort((a, b) => a.data.ordem - b.data.ordem);
}

export async function formacoes() {
  return (await getCollection('formacao')).sort((a, b) => a.data.ordem - b.data.ordem);
}

/** true se o arquivo existe dentro de /public (ex.: "/images/augusto.jpg"). */
export function existeNoPublic(caminho?: string) {
  if (!caminho) return false;
  return fs.existsSync(path.join(process.cwd(), 'public', caminho));
}

export function periodo(inicio: string, fim?: string, previsao = false) {
  if (!fim) return `${inicio} — atual`;
  return `${inicio} — ${fim}${previsao ? ' (previsão)' : ''}`;
}
