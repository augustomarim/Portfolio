---
titulo: "Roll-a-Ball"
resumo: "Jogo 3D em Unity: controle uma bola, colete todos os itens e fuja de um inimigo que te persegue pelo mapa."
tecnologias: ["Unity", "C#"]
imagem: "/images/projetos/roll-a-ball.jpg"
# Foto: Unsplash (licença livre) — https://unsplash.com/photos/x1jh8rLc144
imagemAlt: "Esfera de vidro sobre a areia da praia ao entardecer"
repo: "https://github.com/augustomarim/Roll-a-Ball"
destaque: true
ordem: 2
data: 2026-06-01
---

## O contexto

Foi o jogo que fiz enquanto aprendia a usar a Unity. A ideia era simples: entender, na prática, como funcionam física, entrada do jogador, colisões e interface dentro da engine.

## O jogo

Você controla uma bola numa plataforma e precisa coletar todos os itens espalhados pelo mapa. Um inimigo te persegue o tempo todo: se ele te alcançar, é fim de jogo.

## O que eu implementei

- **Movimento com física:** a bola é movida aplicando força num `Rigidbody`, com o novo Input System da Unity.
- **Inimigo com IA de perseguição:** usa `NavMeshAgent` para calcular o caminho até o jogador, desviando dos obstáculos.
- **Coletáveis e placar:** cada item coletado soma no contador e, ao pegar todos, aparece a tela de vitória.
- **Menus:** tela inicial e tela de configurações, com controles de volume da música e da velocidade do inimigo (a dificuldade).
- **Sons e efeitos:** sons de coleta, de batida na parede, de vitória e de game over, além de partículas no movimento e na derrota.

## O que aprendi

Como organizar a lógica de um jogo em scripts separados (jogador, inimigo, câmera, interface e gerenciador do jogo) e como esses componentes conversam entre si dentro da Unity. Foi a base que uso hoje no estágio com realidade virtual.
