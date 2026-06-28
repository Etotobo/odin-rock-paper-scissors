let computerScore = 0; // Create the computer score variable and initialize  his value to 0
let humanScore = 0; // Create the human score variable and initialize  his value to 0

// This function randomly returns “rock”, “paper” or “scissors”
function getComputerChoice(){ 
    let choiceNumber = Math.floor(Math.random() * 3); // Get a random number between 0 and 2
    let computerChoice ="rock"; // Set the computer choice value to 'rock' for number 0
    if(choiceNumber === 1){
        computerChoice = "paper";   // Set the computer choice value to 'paper' for number 1 
    }else if(choiceNumber === 2){
        computerChoice = "scissors";  // Set the computer choice value to 'scissors' for number 2
    }

    return computerChoice; // Return the computer choice 'rock', 'paper' or 'scissors'
}

// This function takes the user choice and returns it as a lowercase string
function getHumanChoice(roundNumber){
    return prompt(`Round #${roundNumber} Please enter your choice: 'rock' 'paper' or 'scissors'?`);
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

/* This function calls playRound to play 5 rounds, 
keeps track of the scores and declares a winner at the end. */
function playGame(){
    let roundNumber = 1;
        humanChoice = getHumanChoice(roundNumber); // Get the human player choice
        computerChoice = getComputerChoice(); // Get the computer player choice
        if (!humanChoice) break;
        playRound(String(humanChoice).toLowerCase(),computerChoice); // Play a round
        roundNumber++;
    // Declares a winner after 5 rounds
    console.log("---- Game over ! ----");
    console.log(`${humanScore} wins out of 5 rounds`);
    console.log(humanScore > 2 ? "Congratulation!" : "Bad luck!"); 
}

playGame();


