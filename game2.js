let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");

const gencompchoice=()=>{
    const options=["rock","paper","scissors"];
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}

const drawgame=()=>{
    msg.innerText="Game was Draw. Play again.";
    msg.style.backgroundColor="#081b31";
}

const showwinner=(userwin, userchoice, compchoice)=>{
    if(userwin){
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerTex=`You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorepara.innerText=compScore;
        msg.innerText=`You lost. ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}

const playgame=(userchoice)=>{
    console.log("User choice = ",userchoice);
    //Generate Computer choice
    const compchoice= gencompchoice();
    console.log("Comp choice = ",compchoice);

    if(userchoice === compchoice){
        //Draw choice
        drawgame();
    }else{
        let userwin=true;
        if(userchoice==="rock"){
            //scissors Paper
            userwin=compchoice === "paper" ? false : true;
        }else if(userchoice==="paper"){
            //Rock Scissors
            userwin=compchoice === "scissors" ? false : true;
        }else{
            //Rock Paper
            userwin=compchoice === "rock" ? false : true;
        }
        showwinner(userwin, userchoice, compchoice);
    }

}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    })
})