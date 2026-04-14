let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genComputerChoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame = () => {
    // console.log("Game was drawn");
    msg.innerText="Game was Draw.Play again";
    msg.style.backgroundColor="#081b31"
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        // console.log("you win.");
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        // console.log("you lose.");
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`You lost! Opponent's ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }

}

const playgame = (userChoice) => {
    console.log("user's choice=",userChoice);
    const compChoice=genComputerChoice();
    console.log("comp choice=",compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            //paper,scissor
            userWin = compChoice === "paper" ? false:true;
        }
        else if(userChoice === "paper") {
            //rock,scissor
            userWin = compChoice === "scissors" ? true:false;
        }
        else{
            //rock,paper
            userWin = compChoice === "rock" ? false:true;
        }
        showWinner(userWin, userChoice ,compChoice);
    }
    
    
}


choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice=choice.getAttribute("id");
        // console.log("choice was clicked",userChoice);
        playgame(userChoice);
    });
});