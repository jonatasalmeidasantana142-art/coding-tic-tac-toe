# Tic-Tac-Toe

## Sobre o projeto

Jogo da velha desenvolvido em React para a atividade avaliativa da disciplina Coding, da UNINASSAU.

O projeto permite que dois jogadores disputem uma partida em um tabuleiro 3x3, alternando entre X e O.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Git e GitHub

## Funcionalidades

- Tabuleiro interativo 3x3.
- Alternância entre os jogadores X e O.
- Bloqueio de casas já preenchidas.
- Identificação automática do vencedor.
- Identificação de empate.
- Bloqueio de jogadas após o fim da partida.
- Botão para reiniciar o jogo.
- Interface responsiva.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- Git instalado.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/jonatasalmeidasantana142-art/coding-tic-tac-toe.git
```

Entre na pasta:

```bash
cd coding-tic-tac-toe
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

Abra no navegador o endereço informado pelo terminal.

## Como jogar

1. O jogador X começa a partida.
2. Clique em uma casa vazia para realizar uma jogada.
3. Os jogadores alternam entre X e O.
4. Vence quem conseguir alinhar três símbolos na horizontal, vertical ou diagonal.
5. Se todas as casas forem preenchidas sem um vencedor, ocorre um empate.
6. Clique em **Reiniciar Jogo** para começar novamente.

## Equipe e responsabilidades

| Integrante | Função |
|---|---|
| Jônatas de Almeida Santana | Scrum Master |
| Matheus Martins | Desenvolvedor |
| Nathanael Henrique | Desenvolvedor |
| Rafaela Gabriele | Testadora |
| Rafael | Testador |

## Testes

Os testes funcionais foram documentados em `docs/testes.md`.

Todos os testes realizados foram aprovados.

## Controle de versão

O projeto utiliza Git e GitHub para controle de versão e organização do desenvolvimento.

A branch `main` contém a versão estável do projeto.

## Estrutura do projeto

```text
coding-tic-tac-toe/
├── docs/
│   └── testes.md
├── public/
├── src/
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── Game.jsx
│   │   ├── Square.jsx
│   │   └── Status.jsx
│   ├── styles/
│   │   ├── game.css
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md

## Licença

Este projeto está licenciado sob a licença MIT.