function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);

  return choices[randomIndex];
}

function playGame() {
  const btnRock = document.querySelector("#rock");
  const btnPaper = document.querySelector("#paper");
  const btnScissors = document.querySelector("#scissors");
  const divScore = document.querySelector("#score");
  const divResults = document.querySelector("#results");

  let gameOver = false;
  let humanScore = 0;
  let computerScore = 0;

  divScore.textContent = `Human: ${humanScore}, Computer: ${computerScore}`;

  function playRound(humanChoice, computerChoice) {
    if (gameOver) return;

    if (humanChoice === computerChoice) {
      divResults.textContent = "It's a draw!";
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      divResults.textContent = `You win! ${humanChoice[0].toUpperCase() + humanChoice.slice(1)} beats ${computerChoice[0].toUpperCase() + computerChoice.slice(1)}.`;
    } else {
      computerScore++;
      divResults.textContent = `You lose! ${computerChoice[0].toUpperCase() + computerChoice.slice(1)} beats ${humanChoice[0].toUpperCase() + humanChoice.slice(1)}.`;
    }

    divScore.textContent = `Human: ${humanScore}, Computer: ${computerScore}`;

    if (humanScore === 5 || computerScore === 5) {
      gameOver = true;

      divScore.textContent = `Final score: You ${humanScore} - Computer ${computerScore}`;

      if (humanScore > computerScore) {
        divResults.textContent = "Congratulations! You won the game!";
      } else if (computerScore > humanScore) {
        divResults.textContent = "You lost the game!";
      } else {
        divResults.textContent = "The game is a draw!";
      }
    }
  }

  btnRock.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
  });
  btnPaper.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
  });
  btnScissors.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
  });
}

playGame();
