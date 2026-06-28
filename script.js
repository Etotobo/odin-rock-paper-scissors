let computerScore = 0; 
let humanScore = 0; 

// This function randomly returns “rock”, “paper” or “scissors” as the computer choice
function getComputerChoice(){ 
    let choiceNumber = Math.floor(Math.random() * 3); 
    let computerChoice ="rock"; 
    if(choiceNumber === 1){
        computerChoice = "paper";    
    }else if(choiceNumber === 2){
        computerChoice = "scissors";  
    }
    return computerChoice; 
}

/* This function takes the human and computer player choices as arguments, 
plays a single round, increments the round winner’s score 
and logs a winner announcement. */
function playRound(humanChoice,computerChoice){
    if(humanChoice === computerChoice){
        console.log("Match draw same choice!");
    } else if((humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock" )||
    (humanChoice === "scissors" && computerChoice === "paper")){
        console.log(`Congratulation! You won. ${humanChoice} beat ${computerChoice}`);
        humanScore += 1;
    } else {
        console.log(`You lose! ${computerChoice} beat ${humanChoice}`);
        computerScore +=1;
    }
}

const body = document.querySelector("body");
body.style.textAlign = "center";

const title = document.createElement("h1");
title.textContent ="Rock, Paper or Scissors ?";

const container = document.createElement("div");

const btnRock = document.createElement("button");
btnRock.textContent ="Rock";

const btnPaper = document.createElement("button");
btnPaper.textContent ="Paper";

const btnScissors = document.createElement("button");
btnScissors.textContent ="Scissors";

body.appendChild(title);
body.appendChild(container);
container.appendChild(btnRock);
container.appendChild(btnPaper);
container.appendChild(btnScissors);

container.addEventListener("click", function (e) {
    if(e.target.tagName === "BUTTON"){
        playRound(e.target.textContent.toLowerCase(), getComputerChoice());
    } 
});
