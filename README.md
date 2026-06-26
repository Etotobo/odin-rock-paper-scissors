# odin-rock-paper-scissors
The Odin Project - Foundations - JavaScript Basics - Project: Rock Paper Scissors

For this project, we create the game Rock Paper Scissors. 
This game will be played entirely in the console.

Rules: Rock beats scissors, paper beats rock and scissors beat paper.

Pseudocode:
INIT computer score variable to 0
INIT human score variable to 0
FOR round from 1 to 5
    GET the computer choice
        GET a random number between 0 and 2
        IF the number is 0
            SET "rock" as the value of computer choice  
        ELSE IF the number is 1
            SET "paper" as the value of computer choice  
        ELSE
            SET "scissors" as the value of computer choice  
    GET the human choice
        DISPLAY "Please enter your choice"
        READ the input 
        CONVERT the input to a lowercase string 
        SET the input as the human choice
    IF human and computer choices are the same     
        DISPLAY "Match draw same choice!"         
    ELSE IF (human choice is "rock" AND computer choice is "scissors")
    OR (human choice is "paper" AND computer choice is "rock")
    OR (human choice is "scissors" AND computer choice is "paper")        
        DISPLAY "Congratulation! You won. human choice beat computer choice"
        INCREMENT the human score variable
    ELSE
        DISPLAY "You lose! computer choice beats human choice"
        INCREMENT the computer score variable
END FOR
DISPLAY "Game over !" 
DISPLAY human score wins out of 5 rounds
IF human score is greater than 2 
    DISPLAY "Congratulation!"
ELSE
    DISPLAY "Bad luck!"
    
