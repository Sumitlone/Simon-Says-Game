let gameSeq = [];
let userSeq = [];   
let btns = ['one', 'two', 'three', 'four'];
let h2 = document.querySelector("h2");

let level = 0;
let started = false;

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = "Level " + level;
    let randIdx = Math.floor(Math.random() *4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    btnFlash(randBtn);
}

document.addEventListener("keypress", function() {
    if(started == false) {
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);   
}

let allBtns = document.querySelectorAll(".btn");

for(btn of allBtns) {
    btn.addEventListener("click", btnPresed);
}

function checkAns (idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if( userSeq.length === gameSeq.length) {
            setTimeout(function() {
                levelUp();
            }, 1000);
        }
    } else {
        h2.innerHTML = `Game Over, Your score was <b>${level}</b> <br> Press Any Key to Restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        btnFlash(btn);
        reset();
    }
}

function btnPresed() {
    let btn= this;
    btnFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

function reset() {
    level = 0;
    gameSeq = [];
    userSeq = [];
    started = false;
}