let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let btns=["red","green","yellow","purple"]
let h2=document.querySelector("#level");
let body=document.querySelector("body");
let highestScore=0;

let highest=document.querySelector("#highest");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game has started");
        started=true;
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    },1000);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },1000);
}

function levelUp(){
    userSeq=[];
    level++;
    if(level>highestScore){
        highestScore=level;
        highest.innerText=`Your Highest Score : ${highestScore-1}`;
    }
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3)
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    gameFlash(randBtn);


}



function checkAns(idx){
    
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        body.classList.add("bodyBackground");
        setTimeout(function(){
            body.classList.remove("bodyBackground");
        },150);
        h2.innerHTML=`Game Over! Your score was <b>${level-1}</b><br> Press any key to restart`;
        reset();
    }
}
function btnPress(){
   let btn=this;
   userFlash(btn);
   userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress)
}

function reset(){
    gameSeq=[];
    userSeq=[];
    
    level=0;
    started=false;
    
}