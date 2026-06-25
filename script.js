let computerScore = 0;
let humanScore = 0;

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

function getHumanChoice(roundNumber){
    let humanChoice = prompt(`Round #${roundNumber} Please enter your choice: 'rock' 'paper' or 'scissors'?`);
    return String(humanChoice).toLowerCase();
}

function playRound(humanChoice,computerChoice){
    if((humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock" )||
        (humanChoice === "scissors" && computerChoice === "paper")){
            console.log(`Congratulation! You won. ${humanChoice} beat ${computerChoice}`);
            humanScore += 1;
    } else {
            console.log(`You lose! ${computerChoice} beat ${humanChoice}`);
            computerScore +=1;
    }
}

for(let i = 1; i <= 5; i++){
    humanChoice = getHumanChoice(i);
    computerChoice = getComputerChoice();
    playRound(humanChoice,computerChoice);    
}
console.log("----END----");
console.log("Game over !");
console.log(`${humanScore} wins out of 5 rounds`);
console.log("Game over !");

console.log(humanScore > 2 ? "Congratulation!" : "Bad luck!"); 