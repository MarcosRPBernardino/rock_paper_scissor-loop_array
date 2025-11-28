let userChoices = [];
let computerChoices = [];
let round = 0;
let playerWon = false;
let gameOverDisplay = false;

function play(userChoice){

    if (round >= 5 || playerWon) {
        if (!gameOverDisplay) {
            document.getElementById("result").innerHTML += "<br/> Game Over."
            gameOverDisplay = true;
        }
        return;
    }

    round++;

    userChoices.push(userChoice);

    let computerChoice;
    let randomNumber = Math.random();
    let result = "";

    if (randomNumber <0.33) {
        computerChoice = "rock";
    }
    else if(randomNumber<0.66){
        computerChoice = "paper";
    }
    else{
        computerChoice = "scissor";
    }

    computerChoices.push(computerChoice);

    if (userChoice === computerChoice) {
        result="It's a draw!";
    }
    else if(userChoice === "rock" && computerChoice === "scissor"){
        result = "Rock beats scissor, You win!";
        playerWon = true;
    }
    else if(userChoice === "paper" && computerChoice === "rock"){
        result = "Paper beats rock, You win!";
        playerWon = true;
    }
    else if(userChoice === "scissor" && computerChoice === "paper"){
        result="Scissor beats paper, You win!";
        playerWon = true;
    }
    else{
        result = "Computer wins!";
    }

    let roundText = "<p>Round "+ round + ": You chose "+ userChoice + ", computer chose " + computerChoice + "<br/>" + result + "</p><br/>";

    document.getElementById("result").innerHTML += roundText;

    if (round >= 5 || playerWon) {
        if (!gameOverDisplay) {
            document.getElementById("result").innerHTML += "<br/><strong>Game Over</strong>"
            gameOverDisplay = true;

            showHistory();
        }
    }
}

function showHistory(){
    let historyText = "<h2>Your choice history: </h2><ul>";

    for (let i = 0; i < userChoices.length; i++) {
        historyText += "<li>Round ";
        historyText += (i + 1);
        historyText += ": You chose <strong>";
        historyText += userChoices[i];
        historyText += "</strong>, Computer chose <strong>";
        historyText += computerChoices[i];
        historyText += ".</strong></li>";
    }
    historyText += "</ul>"

    document.getElementById("history").innerHTML = historyText;
}