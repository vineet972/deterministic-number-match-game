
export function seedBoard(level) {
  const rows = 3;
  const cols = 9;
  let board = [];

  for (let r = 0; r < rows; r++) {
    let row = [];
    for (let c = 0; c < cols; c++) {
      row.push(Math.floor(Math.random() * 9) + 1);
    }
    board.push(row);
  }

  // Force solvable state
  board[0][0] = 5;
  board[0][1] = 5;
  return board;
}
