let humanScore = 0;
let computerScore = 0;

function getHumanChoice() {
  const choice = prompt("Choose rock, paper, or scissors:");

  return choice.toLowerCase();
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);

  return choices[randomIndex];
}
