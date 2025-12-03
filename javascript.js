// Function that returns rock, paper, or scissors

function getComputerChoice() {
    const randomChoice = Math.floor(Math.random() * 3);

    if (randomChoice === 0) {
        return "rock";
    }
    if (randomChoice === 1) {
        return "paper";
    }
    if (randomChoice === 2) {
        return "scissors";
    }
}
const computerChoice = getComputerChoice();

function getHumanChoice() {
    let userInput = prompt("Rock, paper, or scissors?");
    return userInput;
}


// scores 
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    if (human === computer) {
        console.log("Its a tie!");
    }
    else if (
        (human === "rock" && computer === "scissors") ||
        (human === "scissors" && computer === "paper") ||
        (human === "paper" && computer === "rock")) {

            console.log(`You win! ${human} beats ${computer}`)
            humanScore++;
        }
    else {
        console.log("You lose! " + computer + " beats " + human)
        computerScore++;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);