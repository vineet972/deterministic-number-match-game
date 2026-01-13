
export function addRow(board, level, failedAttempts) {
  let newRow = [];

  if (failedAttempts >= 2) {
    newRow = [3,7,0,0,0,0,0,0,0];
  } else {
    for (let i = 0; i < 9; i++) {
      newRow.push(Math.floor(Math.random() * 9) + 1);
    }
  }

  board.push(newRow);
  return board;
}
