const secretNumber =
Math.floor(Math.random() * 10) + 1;

function checkGuess(){

  const userGuess =
  Number(document.getElementById('guessInput').value);

  if(userGuess === secretNumber){

    document.getElementById('result').innerHTML =
    `🎉 Correct Number`;

  }

  else if(userGuess > secretNumber){

    document.getElementById('result').innerHTML =
    `Too High`;

  }

  else{

    document.getElementById('result').innerHTML =
    `Too Low`;
  }
}