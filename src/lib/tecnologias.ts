import {
  siTypescript, siJavascript, siPython, siOpenjdk, siC, siReact, siNextdotjs, siAstro,
  siHtml5, siCss, siTailwindcss, siNodedotjs, siExpress, siSpringboot, siOpenapiinitiative, siPrisma,
  siPostgresql, siMysql, siMongodb, siUnity, siGit, siGithub, siDocker, siLinux, siVercel, siFigma,
  siFastify, siVite, siVitest, siDotnet, siBlender, siSqlite,
} from 'simple-icons';

/**
 * Ícone e cor de cada tecnologia usada nas tags.
 * - `cor`: cor da marca (tinge o fundo e o ícone). `null` = marca preta/branca:
 *   a tag fica neutra e o ícone usa a cor do texto (funciona no claro e no escuro).
 * - Para adicionar uma nova: importe o ícone de 'simple-icons' (https://simpleicons.org)
 *   e acrescente uma linha. Nomes que não estão aqui viram uma tag simples, sem ícone.
 */
type Icone = { path: string };
const t = (icone: Icone | null, cor: string | null) => ({ path: icone?.path ?? null, cor });

/** Ícone genérico de banco de dados (para "SQL") */
const banco = {
  path: 'M12 2C7.03 2 3 3.57 3 5.5v13C3 20.43 7.03 22 12 22s9-1.57 9-3.5v-13C21 3.57 16.97 2 12 2Zm0 2c4.42 0 7 1.3 7 1.5S16.42 7 12 7 5 5.7 5 5.5 7.58 4 12 4ZM5 8.1C6.6 8.68 9.15 9 12 9s5.4-.32 7-.9V12c0 .2-2.58 1.5-7 1.5S5 12.2 5 12V8.1Zm0 6.5c1.6.58 4.15.9 7 .9s5.4-.32 7-.9v3.9c0 .2-2.58 1.5-7 1.5s-7-1.3-7-1.5v-3.9Z',
};

export const tecnologias: Record<string, { path: string | null; cor: string | null }> = {
  TypeScript: t(siTypescript, '#3178C6'),
  JavaScript: t(siJavascript, '#D4B100'),
  Python: t(siPython, '#3776AB'),
  Java: t(siOpenjdk, '#E76F00'),
  C: t(siC, '#5C6BC0'),
  'C#': t(null, '#9B4F96'), // sem ícone: o simple-icons não tem mais o logo do C#
  SQL: t(banco, '#0E7490'),
  React: t(siReact, '#149ECA'),
  'React Native': t(siReact, '#149ECA'),
  'Next.js': t(siNextdotjs, null),
  Astro: t(siAstro, '#BC52EE'),
  HTML: t(siHtml5, '#E34F26'),
  CSS: t(siCss, '#663399'),
  Tailwind: t(siTailwindcss, '#06B6D4'),
  'Node.js': t(siNodedotjs, '#5FA04E'),
  Express: t(siExpress, null),
  Fastify: t(siFastify, null),
  'Spring Boot': t(siSpringboot, '#6DB33F'),
  'REST APIs': t(siOpenapiinitiative, '#6BA539'),
  Prisma: t(siPrisma, null),
  PostgreSQL: t(siPostgresql, '#4169E1'),
  MySQL: t(siMysql, '#4479A1'),
  MongoDB: t(siMongodb, '#47A248'),
  Unity: t(siUnity, null),
  Git: t(siGit, '#F03C2E'),
  GitHub: t(siGithub, null),
  Docker: t(siDocker, '#2496ED'),
  Linux: t(siLinux, '#D4A800'),
  Vercel: t(siVercel, null),
  Figma: t(siFigma, '#F24E1E'),
  Vite: t(siVite, '#646CFF'),
  Vitest: t(siVitest, '#6E9F18'),
  '.NET': t(siDotnet, '#7B5CE0'),
  WPF: t(null, '#7B5CE0'),
  'Entity Framework Core': t(null, '#9B7BEA'),
  SQLite: t(siSqlite, '#3A86C8'),
  Blender: t(siBlender, '#E87D0D'),
  'XR Toolkit': t(null, '#C7C2D6'),
  'Realidade Virtual': t(null, '#C7C2D6'),
  'Power BI': t(null, '#F2C811'),
  Excel: t(null, '#21A366'),
};
