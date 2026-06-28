let computerScore = 0; 
let humanScore = 0; 
let draw = 0; 

const body = document.querySelector("body");
body.style.textAlign = "center";

const title = document.createElement("h1");
title.textContent ="Rock, Paper or Scissors ?";

const buttons = document.createElement("div");

const btnRock = document.createElement("button");
btnRock.textContent ="Rock";

const btnPaper = document.createElement("button");
btnPaper.textContent ="Paper";

const btnScissors = document.createElement("button");
btnScissors.textContent ="Scissors";

body.appendChild(title);
body.appendChild(buttons);
buttons.appendChild(btnRock);
buttons.appendChild(btnPaper);
buttons.appendChild(btnScissors);

const results = document.createElement("div");
results.style.margin = "20px";

function displayResult(text, color){
    results.style.color = color;
    results.textContent = text;
    body.appendChild(results);
}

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
        displayResult("Match draw same choice!", "black");
        draw++
    } else if((humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock" )||
    (humanChoice === "scissors" && computerChoice === "paper")){
        displayResult(`Congratulation! You won. ${humanChoice} beat ${computerChoice}`, "green");
        humanScore++;
    } else {
        displayResult(`You lose! ${computerChoice} beat ${humanChoice}`, "red");
        computerScore++;
    }
}

// Logic to play the game and announce the winner at the end
buttons.addEventListener("click", function (e) {
    if(e.target.tagName === "BUTTON"){
        playRound(e.target.textContent.toLowerCase(), getComputerChoice());
        if(computerScore === 5 || humanScore === 5) {
            results.style.fontWeight = "bold";
            if(computerScore > humanScore){
                displayResult(`You loose ! Only ${humanScore} wins of ${humanScore + computerScore + draw}`, "red");
            }else{
                displayResult(`Congratulation ! ${humanScore} wins of ${humanScore + computerScore + draw}`, "green");
            }            
            body.removeChild(title);
            body.removeChild(buttons);
        }
    } 
});

