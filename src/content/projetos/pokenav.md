---
titulo: "PokéNav"
resumo: "Pokédex, compêndio, mapas e builder de times de Pokémon, jogo por jogo e em português, com contas de usuário e validação de times."
tecnologias: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind", "Vite"]
imagem: "/images/projetos/pokenav-capa.png"
imagemAlt: "Imagem de prévia do PokéNav: o nome, a frase \"Pokédex, golpes, mapas e times, jogo por jogo. Em português.\" e o ícone do PokéNav"
imagemAjuste: "inteira"
imagemFundo: "#18202c"
capa: "/images/projetos/pokenav-capa.png"
repo: "https://github.com/augustomarim/Pokenav"
demo: "https://pokenav-phi.vercel.app/"
destaque: true
ordem: 2
data: 2026-12-06
---

## O que é

O PokéNav é um guia de Pokémon na web, todo em português, que muda de acordo com o **jogo escolhido**. A Pokédex, os golpes e os mapas mostram os dados daquela versão, como Red/Blue, Gold/Silver/Crystal ou Emerald.

## O que dá para fazer

- **Pokédex:** Pokémon por região, com Pokédex nacional e regional, busca por nome ou número e filtros combináveis de região e tipo. A ficha mostra formas, tipos, atributos, habilidades, evolução e golpes no contexto do jogo.
- **Compêndio:** itens, Pokébolas, berries, golpes, habilidades, naturezas e treinadores.
- **Mapa:** mapas de Kanto, Johto e Hoenn. Cada rota ou cidade tem os encontros, os treinadores e as conexões.
- **Builder:** monta times por jogo e formato. Cada membro tem forma, nível, habilidade, item, natureza, IVs, EVs e golpes, e o time é validado pelas regras do formato.
- **Conta:** cadastro, login, avatar e tema claro ou escuro, com a escolha salva.

Os filtros ficam na URL, então dá para copiar o link e compartilhar uma busca.

## Arquitetura

O projeto é dividido em duas partes:

- **Frontend:** React com TypeScript, Vite e Tailwind.
- **Backend:** API em Express com TypeScript e Prisma, sobre um banco PostgreSQL.

O hub de navegação da tela inicial usa a ideia do hub do [Grimório](/projetos/grimorio) como referência.

## Dados

Os dados vêm de arquivos CSV do PokéAPI, importados para o banco por scripts próprios: catálogo, descrições, geografia, treinadores e os mapas de cada versão. O banco guarda também o histórico de tipos, atributos e habilidades, porque eles mudaram entre as gerações.

A validação de times usa o validador do **Pokémon Showdown** (`@pkmn/sim`). Como ele só responde em inglês, escrevi uma camada que traduz para o português as mensagens de erro mais comuns.

## Segurança da conta

- Senhas guardadas com **scrypt**, comparadas em tempo constante.
- Login com **token de acesso (JWT)** de curta duração e **refresh token**, guardado no banco apenas como hash.
- O login fica lembrado entre visitas, e a renovação do token é segura mesmo com o site aberto em várias abas.
- **Limite de tentativas** de login por IP.
- Trocar a senha encerra a sessão nos outros dispositivos.

## Deploy

O frontend está na **Vercel** e a API no **Render**, com o banco no **Neon**. A Vercel repassa as chamadas de `/api` para o Render, então o site e a API usam a mesma origem e não precisam de CORS. As migrations do banco rodam sozinhas a cada deploy.
