let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const user_score_span = document.querySelector("#player-score");
const computer_score_span = document.querySelector("#computer-score");
const restartBtn = document.querySelector("#restart-btn");

restartBtn.addEventListener("click", () => {
    // Reset scores
    userscore = 0;
    computerscore = 0;

    // Update score display
    document.getElementById("player-score").textContent = 0;
    document.getElementById("computer-score").textContent = 0;

    // Reset message back to default
    document.getElementById("msg").textContent = "Play your move!";
    document.getElementById("msg").style.backgroundColor = "black";
});


getcomputerchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const ind = Math.floor(Math.random() * 3);
    return options[ind];
}
getwinner = (userchoice, computerchoice) => {
    if (userchoice === computerchoice) {
        msg.innerText = "It's a tie!" + "Choose to play again?";
        msg.style.backgroundColor = "#28587B";
    } else {
        if (userchoice === "rock") {
            if (computerchoice === "paper") {
                msg.innerText = "You lose!" + " play your move again";
                msg.style.backgroundColor = "red";
                computerscore++;
                computer_score_span.innerText = computerscore;
            } else {
                msg.innerText = "You win!" + " play your move again";
                msg.style.backgroundColor = "green";
                userscore++;
                user_score_span.innerText = userscore;
            }
        }
        if (userchoice === "paper") {
            if (computerchoice === "scissors") {
                msg.innerText = "You lose!" + " play your move again";
                msg.style.backgroundColor = "red";
                computerscore++;
                computer_score_span.innerText = computerscore;
            } else {
                msg.innerText = "You win!" + " play your move again";
                msg.style.backgroundColor = "green";
                userscore++;
                user_score_span.innerText = userscore;
            }
        }
        if (userchoice === "scissors") {
            if (computerchoice === "rock") {
                msg.innerText = "You lose!" + " play your move again";
                msg.style.backgroundColor = "red";
                computerscore++;
                computer_score_span.innerText = computerscore;
            } else {
                msg.innerText = "You win!" + " play your move again";
                msg.style.backgroundColor = "green";
                userscore++;
                user_score_span.innerText = userscore;
            }
        }
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        console.log(userchoice);
        const computerchoice = getcomputerchoice();
        console.log(computerchoice);
        getwinner(userchoice, computerchoice);
    })
});