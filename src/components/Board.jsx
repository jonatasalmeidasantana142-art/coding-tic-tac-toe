
import Square from "./Square";

function Board({ squares, onPlay }) {
  return (
    <div className="board">
      {squares.map((square, index) => (
        <Square
          key={index}
          value={square}
          onSquareClick={() => onPlay(index)}
        />
      ))}
    </div>
  );
}

export default Board;