
import { useState } from "react";
import Board from "./Board";
import Status from "./Status";

function calculateWinner(squares) {
  const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of winningLines) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }

  return null;
}

function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);

  function handlePlay(index) {
    if (squares[index] || winner) {
      return;
    }

    const nextSquares = [...squares];

    nextSquares[index] = xIsNext ? "X" : "O";

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <main className="game">
      <h1>Tic-Tac-Toe</h1>

      <Status
        winner={winner}
        isDraw={isDraw}
        xIsNext={xIsNext}
      />

      <Board squares={squares} onPlay={handlePlay} />

      <button className="reset-button" onClick={handleReset}>
        Reiniciar Jogo
      </button>
    </main>
  );
}

export default Game;