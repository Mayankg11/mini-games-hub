let wins = 0;
let losses = 0;
let ties = 0;

function playGame(playerMove) {

  const computerMove = pickComputerMove();

  let result = '';

  if (playerMove === 'scissors') {

    if (computerMove === 'rock') {
      result = 'You lose.';
    }

    else if (computerMove === 'paper') {
      result = 'You win.';
    }

    else if (computerMove === 'scissors') {
      result = 'Tie.';
    }

  }

  else if (playerMove === 'paper') {

    if (computerMove === 'rock') {
      result = 'You win.';
    }

    else if (computerMove === 'paper') {
      result = 'Tie.';
    }

    else if (computerMove === 'scissors') {
      result = 'You lose.';
    }

  }

  else if (playerMove === 'rock') {

    if (computerMove === 'rock') {
      result = 'Tie.';
    }

    else if (computerMove === 'paper') {
      result = 'You lose.';
    }

    else if (computerMove === 'scissors') {
      result = 'You win.';
    }
  }

  if(result === 'You win.'){
    wins++;
  }

  else if(result === 'You lose.'){
    losses++;
  }

  else{
    ties++;
  }

  document.getElementById('wins').innerHTML = wins;
  document.getElementById('losses').innerHTML = losses;
  document.getElementById('ties').innerHTML = ties;

  document.getElementById('resultBox').innerHTML =
  `
  You picked <b>${playerMove}</b><br>
  Computer picked <b>${computerMove}</b><br><br>
  <h2>${result}</h2>
  `;
}

function pickComputerMove() {

  const randomNumber = Math.random();

  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {

    computerMove = 'rock';

  }

  else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {

    computerMove = 'paper';

  }

  else if (randomNumber >= 2 / 3 && randomNumber < 1) {

    computerMove = 'scissors';
  }

  return computerMove;
}