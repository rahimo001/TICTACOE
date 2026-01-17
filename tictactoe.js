var turn = "X";
var playedCell = [];
var playedTime = 0;
var score = { "Player 1": 0, "Player 2": 0 };

// Set random background image on every refresh
document.body.style.backgroundImage = `url('background${Math.floor(
  Math.random() * 5
) + 1}.jpg')`;

// Set the colors of X and O to white
var xColor = "white";
var oColor = "white";

// Add Player Names
var playerNames = {
  "Player 1": prompt("Enter name for Player 1") || "Player 1",
  "Player 2": prompt("Enter name for Player 2") || "Player 2",
};

var tbl = document.createElement("table");

var tblBody = document.createElement("tbody");

// cells creation
var identifier = 0;
for (var j = 0; j <= 2; j++) {
  // table row creation
  var row = document.createElement("tr");

  for (var i = 0; i <= 2; i++) {
    var cell = document.createElement("td");

    row.appendChild(cell);

    cell.setAttribute("width", 120);
    cell.setAttribute("height", 120);
    cell.setAttribute("align", "center");
    cell.setAttribute("valign", "center");
    cell.addEventListener("click", playTurn);
    cell.identifier = identifier;
    cell.classList.add("cell");
    identifier = identifier + 1;

    cell.style.fontSize = "xxx-large";
    cell.style.backgroundColor = "grey";
  }

  tblBody.appendChild(row);
}

tbl.appendChild(tblBody);
document.getElementById("tictactoe").appendChild(tbl);

// Add scoreboard
var scoreboard = document.createElement("div");
scoreboard.innerHTML = `<p>${playerNames["Player 1"]}: 0</p><p>${playerNames["Player 2"]}: 0</p>`;
document.body.appendChild(scoreboard);

// Add refresh button
var refreshButton = document.createElement("button");
refreshButton.textContent = "Refresh";
refreshButton.addEventListener("click", refreshGame);
document.body.appendChild(refreshButton);

// Add change color button
var changeColorButton = document.createElement("button");
changeColorButton.textContent = "Change Board Color";
changeColorButton.addEventListener("click", changeBoardColor);
document.body.appendChild(changeColorButton);

function playTurn() {
  if (this.innerHTML === "X" || this.innerHTML === "O") {
    return;
  }

  playedTime = playedTime + 1;
  playedCell[this.identifier] = turn;
  this.innerHTML = turn;

  if (hasWon(turn)) {
    alert(playerNames[turn] + " has won the game");
    score[turn]++;
    updateScoreboard();
    init();
  }

  if (turn === "X") {
    this.style.color = xColor;
    turn = "O";
  } else {
    this.style.color = oColor;
    turn = "X";
  }

  if (playedTime === 9) {
    alert("Draw game");
    init();
  }
}

function hasWon(play) {
  // Check rows, columns, and diagonals for a win
  for (let i = 0; i < 3; i++) {
    if (
      playedCell[i * 3] === play &&
      playedCell[i * 3 + 1] === play &&
      playedCell[i * 3 + 2] === play
    ) {
      return true;
    }

    if (
      playedCell[i] === play &&
      playedCell[i + 3] === play &&
      playedCell[i + 6] === play
    ) {
      return true;
    }
  }

  if (
    playedCell[0] === play &&
    playedCell[4] === play &&
    playedCell[8] === play
  ) {
    return true;
  }

  if (
    playedCell[2] === play &&
    playedCell[4] === play &&
    playedCell[6] === play
  ) {
    return true;
  }

  return false;
}

function init() {
  playedTime = 0;
  turn = "X";
  playedCell = [];
  var allCells = document.getElementsByClassName("cell");
  for (let item of allCells) {
    item.innerHTML = "";
    item.style.color = "black"; // Reset text color
  }
}

function refreshGame() {
  init();
  score = { "Player 1": 0, "Player 2": 0 };
  updateScoreboard();
}

function updateScoreboard() {
  scoreboard.innerHTML = `<p>${playerNames["Player 1"]}: ${score["Player 1"]}</p><p>${playerNames["Player 2"]}: ${score["Player 2"]}</p>`;
}

function changeBoardColor() {
  var randomColor = getRandomColor();
  var allCells = document.getElementsByClassName("cell");
  for (let item of allCells) {
    item.style.backgroundColor = randomColor;
  }
}

function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
