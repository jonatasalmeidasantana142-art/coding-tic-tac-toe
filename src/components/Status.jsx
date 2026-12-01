
function Status({ winner, isDraw, xIsNext }) {
  let message;

  if (winner) {
    message = `Vencedor: ${winner}`;
  } else if (isDraw) {
    message = "Empate!";
  } else {
    message = `Próximo jogador: ${xIsNext ? "X" : "O"}`;
  }

  return <h2 className="status">{message}</h2>;
}

export default Status;