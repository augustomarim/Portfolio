import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projetos: um arquivo .md por projeto em src/content/projetos/.
 * O nome do arquivo vira a URL: grimorio.md -> /projetos/grimorio
 */
const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    tecnologias: z.array(z.string()).default([]),
    /** Caminho dentro de /public, ex.: "/images/projetos/grimorio.png" */
    imagem: z.string().optional(),
    imagemAlt: z.string().optional(),
    /** "cover" preenche o card (prints de tela); "contain" centraliza com margem (logos); "inteira" mostra a imagem toda, sem cortar nem margem (embeds) */
    imagemAjuste: z.enum(['cover', 'contain', 'inteira']).default('cover'),
    /** Cor de fundo atrás da imagem, ex.: "#f6f4f0" (útil para logos) */
    imagemFundo: z.string().optional(),
    /** Imagem grande do topo da página do case (ex.: capa 1200x630). Se vazio, usa "imagem" */
    capa: z.string().optional(),
    repo: z.string().optional(),
    demo: z.string().optional(),
    /** Aparece no carrossel da Home */
    destaque: z.boolean().default(false),
    /** Ordem no carrossel (1 = primeiro) */
    ordem: z.number().default(99),
    data: z.coerce.date(),
    /** Rascunhos aparecem só no `npm run dev`, nunca no site publicado */
    rascunho: z.boolean().default(false),
  }),
});

/** Cursos e certificações: src/content/cursos.json */
const cursos = defineCollection({
  loader: file('src/content/cursos.json'),
  schema: z.object({
    id: z.string(),
    nome: z.string(),
    instituicao: z.string(),
    /** Opcional: sem ano, o item vai para o fim da lista */
    ano: z.number().optional(),
    /** Mês (1–12), só para ordenar dentro do mesmo ano */
    mes: z.number().min(1).max(12).optional(),
    certificado: z.string().optional(),
    rascunho: z.boolean().default(false),
  }),
});

/** Experiência profissional: src/content/experiencia.json */
const experiencia = defineCollection({
  loader: file('src/content/experiencia.json'),
  schema: z.object({
    id: z.string(),
    cargo: z.string(),
    empresa: z.string(),
    inicio: z.string(),
    /** Deixe vazio (ou remova) se ainda é atual */
    fim: z.string().optional(),
    descricao: z.string(),
    tecnologias: z.array(z.string()).default([]),
    ordem: z.number().default(99),
  }),
});

/** Formação acadêmica: src/content/formacao.json */
const formacao = defineCollection({
  loader: file('src/content/formacao.json'),
  schema: z.object({
    id: z.string(),
    tipo: z.string(),
    curso: z.string(),
    instituicao: z.string(),
    inicio: z.string(),
    fim: z.string(),
    previsao: z.boolean().default(false),
    ordem: z.number().default(99),
  }),
});

export const collections = { projetos, cursos, experiencia, formacao };
