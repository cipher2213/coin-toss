let userChoice = "";
let score = 0;

const coin = document.getElementById("coin");
const resultText = document.getElementById("result");
const scoreText = document.getElementById("score");

document.getElementById("heads").onclick = () => choose("Heads");
document.getElementById("tails").onclick = () => choose("Tails");
document.getElementById("toss").onclick = tossCoin;

function choose(choice){
  userChoice = choice;
  resultText.innerText = "You chose " + choice;
}

function tossCoin(){

  if(!userChoice){
    resultText.innerText = "Choose Heads or Tails first!";
    return;
  }

  coin.style.transform = "rotateY(720deg)";

  setTimeout(() => {

    const result = Math.random() < 0.5 ? "Heads" : "Tails";

    coin.innerText = result === "Heads" ? "🙂" : "🐍";

    if(result === userChoice){
      score++;
      resultText.innerText = "🎉 Correct! It was " + result;
    }else{
      resultText.innerText = "😢 Wrong! It was " + result;
    }

    scoreText.innerText = "Score: " + score;

  }, 600);
}

    