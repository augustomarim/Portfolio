# Portfólio — Augusto Luiz Marim

Site feito com **Astro + Tailwind CSS**, hospedado na **Vercel**. Todo o conteúdo fica em arquivos simples (JSON e Markdown). Não precisa mexer no código para atualizar o site.

## Rodar no computador

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:4321
npm run build    # gera a versão final em dist/ (a Vercel faz isso sozinha)
```

> No `npm run dev`, itens com `"rascunho": true` aparecem para você conferir. No site publicado eles ficam escondidos.

## Onde editar cada coisa

| Quero mudar…                                  | Arquivo                                   |
| --------------------------------------------- | ----------------------------------------- |
| Nome, título, status, cidade, e-mail, redes   | `src/data/perfil.json`                    |
| Texto "Sobre mim"                             | `src/data/perfil.json` → `sobre` (um item por parágrafo) |
| Stack (grupos e tecnologias)                  | `src/data/perfil.json` → `stack`          |
| Idiomas                                       | `src/data/perfil.json` → `idiomas` (`tom`: `neutro`, `vivo` ou `destaque`) |
| "Estudando agora"                             | `src/data/perfil.json` → `estudando`      |
| Usuário do GitHub (gráfico de contribuições)  | `src/data/perfil.json` → `githubUsuario`  |
| Experiência profissional                      | `src/content/experiencia.json`            |
| Formação (faculdade, IFES)                    | `src/content/formacao.json`               |
| Cursos e certificações (`mes` é opcional, só ordena) | `src/content/cursos.json`  |
| Projetos                                      | `src/content/projetos/*.md`               |
| Foto                                          | coloque em `public/images/augusto.jpg`    |
| Currículo em PDF                              | coloque em `public/cv-augusto-marim.pdf`  |

Foto e PDF são opcionais. Se o arquivo não existir, o site mostra um espaço reservado e esconde o botão "Baixar PDF".

### Adicionar um curso

Em `src/content/cursos.json`, adicione um item (o `id` precisa ser único):

```json
{
  "id": "aws-cloud-practitioner",
  "nome": "AWS Cloud Practitioner",
  "instituicao": "Amazon Web Services",
  "ano": 2026,
  "certificado": "https://link-do-certificado"
}
```

O card verde "Conquistas" conta os cursos sozinho.

### Adicionar uma experiência

Em `src/content/experiencia.json`. Se ainda é atual, **não coloque `fim`**: aparece o selo "ATUAL". `ordem` define a posição (1 = primeiro).

### Adicionar um projeto

1. Crie `src/content/projetos/nome-do-projeto.md`. O nome do arquivo vira a URL `/projetos/nome-do-projeto`.
2. Coloque as imagens em `public/images/projetos/`.
3. Use este modelo:

```md
---
titulo: Nome do projeto
resumo: Uma frase dizendo o que ele faz.
tecnologias: [TypeScript, React]
imagem: /images/projetos/nome-do-projeto.png
imagemAlt: Tela principal do projeto
repo: https://github.com/usuario/repo
demo: https://projeto.vercel.app
destaque: true     # aparece no carrossel da Home
ordem: 2           # posição no carrossel
data: 2026-06-01
rascunho: false
---

## O problema
...

## A solução
...
```

Todos os projetos aparecem em `/projetos`. Os que têm `destaque: true` também aparecem no carrossel.

## Páginas

- `/`: Home (bento, projetos, experiência, formação, contato)
- `/projetos` e `/projetos/[nome]`: lista e case de cada projeto
- `/curriculo`: currículo online. O botão "Imprimir / salvar PDF" gera um PDF limpo direto do navegador.

## Publicar na Vercel

1. Crie um repositório no GitHub e envie este projeto (`git push`).
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. A Vercel detecta o Astro sozinha, então é só clicar em **Deploy**.
3. A partir daí, cada `git push` na branch `main` publica o site automaticamente.
4. Se o endereço final for outro, atualize `site` em `astro.config.mjs`. Ele é usado nos links de compartilhamento.

O gráfico do GitHub é atualizado a cada deploy. Para mantê-lo sempre fresco, crie um *Deploy Hook* na Vercel e agende-o (por exemplo, diariamente com GitHub Actions).
