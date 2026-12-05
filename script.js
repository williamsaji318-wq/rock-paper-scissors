"use strict";
let userScore = 0;
let computerScore = 0;

const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
const para = document.querySelector("p");

function computerChoice() {
    
    while (true) {
        const number = Math.floor(Math.random()*100);
        if (number < 33) {
            return "rock";
        } else if (number < 66) {
            return "paper";
        } else if (number < 99) {
            return "scissors";
        }
    }
}

function playRound(uChoice) {
    const cChoice = computerChoice();
    if (uChoice === "rock" && cChoice === "scissors") {
        userScore += 1;
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  user wins this round!";
    } else if (uChoice === "paper" && cChoice === "rock") {
        userScore += 1;
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  user wins this round!";
    } else if (uChoice === "scissors" && cChoice === "paper") {
        userScore += 1;
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  user wins this round!";
    } else if (cChoice === "rock" && uChoice === "scissors") {
        computerScore += 1;
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  verity wins this round!";
    } else if (cChoice === "paper" && uChoice === "rock") {
        computerScore += 1;
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  verity wins this round!";
    } else if (cChoice === "scissors" && uChoice === "paper") {
        computerScore +=1;
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  verity wins this round!";
    } else {
        para.textContent = "user chose "+ uChoice +" verity chose "+ cChoice + "  its a tie";
    }
}

rock.addEventListener("click",() => playRound("rock"));
paper.addEventListener("click",() => playRound("paper"));
scissors.addEventListener("click",() => playRound("scissors"));





