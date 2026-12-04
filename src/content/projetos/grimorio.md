---
titulo: "Grimório"
resumo: "Construtor de fichas de D&D 2024 com compêndio de regras, contas de usuário e sincronização das fichas."
tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Tailwind", "Docker"]
imagem: "/images/projetos/grimorio-logo.svg"
imagemAlt: "Logo do Grimório: um dado de vinte faces"
imagemAjuste: "contain"
imagemFundo: "#f6f4f0"
capa: "/images/projetos/grimorio-capa.png"
repo: "https://github.com/augustomarim/Grimorio"
demo: "https://grimorio-iota-three.vercel.app/"
destaque: true
ordem: 1
data: 2026-01-01
---

## O contexto

O Grimório começou como um trabalho da faculdade com tema livre e um único requisito: precisava ser um **sistema web**. Como eu já jogava D&D, escolhi resolver um problema que eu mesmo tinha na mesa: montar fichas de personagem e consultar regras espalhadas em vários lugares.

## O problema

Criar uma ficha de D&D à mão é lento e fácil de errar. Cada escolha de espécie, classe, antecedente e nível libera outras escolhas, como perícias, talentos e magias. Os pré-requisitos de multiclasse dependem dos atributos no momento em que você sobe de nível. As regras ficam espalhadas entre livros e sites.

## A solução

Um site que junta duas coisas:

- **Construtor de fichas guiado:** origem, atributos, classe e progressão até o nível 20, com as escolhas de cada nível liberadas na hora certa. Inclui multiclasse, magias aprendidas por nível, trocas de magias e invocações, manobras e talentos.
- **Compêndio do jogo:** um catálogo com 25 espécies, 13 classes, 76 subclasses e 71 antecedentes, o mesmo que o construtor usa para validar as escolhas.

Com uma conta, as fichas ficam salvas e sincronizadas. Sem conta, dá para usar tudo localmente no navegador.

## Decisões técnicas

- **Um catálogo só para front e back.** O frontend e a API leem o mesmo pacote de regras, então o que o construtor mostra é exatamente o que o servidor aceita.
- **Sincronização que não perde edição.** O navegador guarda uma cópia da ficha para sobreviver a quedas de conexão. Cada ficha tem uma revisão: se a mesma ficha for editada em dois lugares, o sistema detecta o conflito e deixa escolher entre salvar como nova ficha ou carregar a versão da conta.
- **API em Node.js + TypeScript com Fastify e PostgreSQL**, com migrações versionadas, senhas com Argon2, cookies de sessão, rate limit e cabeçalhos de segurança.
- **Testes de verdade no banco.** A suíte de integração cria schemas temporários num PostgreSQL só de testes e apaga tudo no fim. A CI roda os testes com PostgreSQL 17 e valida a imagem Docker.

## Status atual

O site está no ar e funcional. O compêndio e o construtor cobrem as regras básicas de D&D 2024, mas ainda não certifiquei todas as regras do livro. Isso está documentado no repositório.

## Próximos passos

- Validar as regras restantes de D&D 2024 com testes automatizados.
- Exportar a ficha em PDF, pronta para imprimir e levar para a mesa.
