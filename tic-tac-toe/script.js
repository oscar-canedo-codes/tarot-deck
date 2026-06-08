//This is an example comment.
const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];
  const getBoard = () => board;
  const placeMark = (index, marker) => {
    if (board[index] !== "") return false;
    board[index] = marker;
    return true;
  };

  const resetBoard = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return {
    getBoard,
    placeMark,
    resetBoard
  };
})();

const Player = (name, marker) => {

  return {
    name,
    marker
  };

};

const GameController = (() => {
  const player1 = Player("Juan", "X");
  const player2 = Player("Oscar", "O");

  let currentPlayer = player1;
  let gameOver = false;

  const switchPlayer = () => {
    currentPlayer =
      currentPlayer === player1
        ? player2
        : player1;
  };

  const playRound = (index) => {
    if (gameOver) return;

    const success =
      Gameboard.placeMark(index, currentPlayer.marker);
    if (!success) return;
    checkWinner();
    switchPlayer();
  };

  const checkWinner = () => {
    const board = Gameboard.getBoard();
    const winningCombos = [
      [0,1,2],
      [3,4,5],
      [6,7,8],

      [0,3,6],
      [1,4,7],
      [2,5,8],

      [0,4,8],
      [2,4,6]
    ];

    for (let combo of winningCombos) {
      const [a,b,c] = combo;
      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {
        console.log(`${currentPlayer.name} wins!`);
        gameOver = true;
        return;
      }
    }

    const tie = board.every(cell => cell !== "");
    if (tie) {
      console.log("Tie game!");
      gameOver = true;
    }
  };

  const restart = () => {
    Gameboard.resetBoard();
    gameOver = false;
    currentPlayer = player1;
  };

  return {
    playRound,
    restart
  };

})();

const DisplayController = (() => {
  const gameboardDiv =
    document.getElementById("gameboard");
    const render = () => {

    gameboardDiv.innerHTML = "";

    const board = Gameboard.getBoard();

    board.forEach((cell, index) => {

      const cellDiv =
        document.createElement("div");

      cellDiv.classList.add("cell");

      cellDiv.textContent = cell;

      cellDiv.addEventListener("click", () => {

        GameController.playRound(index);

        render();

      });

      gameboardDiv.appendChild(cellDiv);

    });
  };
  render();

  const restartBtn =
    document.getElementById("restartBtn");
    restartBtn.addEventListener("click", () => {
    GameController.restart();
    render();
  });

  const statusDiv =
  document.getElementById("status");

  const updateStatus = (message) => {
    statusDiv.textContent = message;
  };

})();
