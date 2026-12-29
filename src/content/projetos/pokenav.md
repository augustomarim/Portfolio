---
titulo: "PokéNav"
resumo: "Pokédex, compêndio, mapas e builder de times de Pokémon, jogo por jogo, em português ou inglês, com contas de usuário e validação de times."
tecnologias: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind", "Vite"]
imagem: "/images/projetos/pokenav-logo.svg"
imagemAlt: "Ícone do PokéNav: o aparelho PokéNav em laranja, com a lente vermelha e azul no centro"
imagemAjuste: "contain"
imagemFundo: "#161e2a"
capa: "/images/projetos/pokenav-capa.png"
repo: "https://github.com/augustomarim/Pokenav"
demo: "https://pokenav-phi.vercel.app/"
destaque: true
ordem: 2
data: 2026-12-06
---

## O que é

O PokéNav é um guia de Pokémon na web, em português ou inglês, que muda de acordo com o **jogo escolhido**. A Pokédex, os golpes e os mapas mostram os dados daquela versão, como Red/Blue, Gold/Silver/Crystal ou Emerald.

## O que dá para fazer

- **Pokédex:** Pokémon por região, com Pokédex nacional e regional, busca por nome ou número, filtros combináveis de região e tipo e alternância entre Normal e Shiny.
- **Ficha:** formas, tipos, atributos, habilidades, evolução e golpes no contexto do jogo, com sprites Normal e Shiny nas versões HOME, pixel e animada. Passar o mouse num golpe mostra um resumo, e clicar abre a página dele no Compêndio.
- **Compêndio:** itens, Pokébolas, berries, golpes, habilidades, naturezas e treinadores.
- **Mapa:** mapas de Kanto, Johto e Hoenn. Cada rota ou cidade tem os encontros, os treinadores e as conexões.
- **Builder:** monta times por jogo e formato. Cada membro tem forma, nível, habilidade, item, natureza, IVs, EVs e golpes, e o time é validado pelas regras do formato.
- **Conta:** cadastro, login, avatar, tema claro ou escuro e jogo preferido.

Os filtros ficam na URL, então dá para copiar o link e compartilhar uma busca.

## Português e inglês

A interface inteira funciona em **português ou inglês**, com um seletor no cabeçalho e nas configurações. A escolha fica salva no navegador.

No modo português, golpes e habilidades têm **descrições próprias em português**, guardadas no projeto e carregadas no banco por um script. Elas aparecem no Compêndio, na ficha e no Builder.

## Arquitetura

O projeto é dividido em duas partes:

- **Frontend:** React com TypeScript, Vite e Tailwind.
- **Backend:** API em Express com TypeScript e Prisma, sobre um banco PostgreSQL.

O hub de navegação da tela inicial usa a ideia do hub do [Grimório](/projetos/grimorio) como referência.

## Dados

Toda a consulta é feita no banco da aplicação. Os dados vêm de arquivos CSV do PokéAPI, importados por scripts próprios: catálogo, descrições, geografia e treinadores. Os mapas e seus marcadores são gerados a partir dos projetos pret. Sprites e áudios vêm dos repositórios de sprites e cries do PokéAPI. O banco guarda também o histórico de tipos, atributos e habilidades, porque eles mudaram entre as gerações.

A validação de times usa o validador do **Pokémon Showdown** (`@pkmn/sim`). Como ele só responde em inglês, escrevi uma camada que traduz para o português as mensagens de erro mais comuns.

## Segurança da conta

- Senhas guardadas com **scrypt**, comparadas em tempo constante.
- Login com **token de acesso (JWT)** de curta duração e **refresh token**, guardado no banco apenas como hash.
- O login fica lembrado entre visitas, e a renovação do token é segura mesmo com o site aberto em várias abas.
- **Limite de tentativas** de login por IP.
- Trocar a senha encerra a sessão nos outros dispositivos.

## Desempenho

- As respostas públicas da API ficam em **cache** na memória do servidor, no navegador (1 hora) e na CDN da Vercel (1 dia). Rotas com login nunca entram no cache.
- A Pokédex carrega todos os Pokémon de uma vez, mas os cartões fora da tela não são desenhados.
- As páginas do site são carregadas sob demanda.

## Deploy

O frontend está na **Vercel** e a API no **Render**, com o banco no **Neon**. A Vercel repassa as chamadas de `/api` para o Render, então o site e a API usam a mesma origem e não precisam de CORS. As migrations do banco rodam sozinhas a cada deploy, e um agendamento no GitHub Actions mantém a API do Render acordada no plano gratuito.
