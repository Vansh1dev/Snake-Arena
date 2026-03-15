/* 
Snake Arena
Created by Vansh Satija
*/

console.log("Snake Arena - Created by Vansh Satija");

/* ===== CANVAS SETUP ===== */

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let snake;
let food;

let dx;
let dy;

let score = 0;
let highScore = localStorage.getItem("snakeHighScore") || 0;

document.getElementById("highScore").innerText = highScore;

let game;


/* ===== MENU SYSTEM ===== */

function openModeMenu(){

document.getElementById("mainMenu").style.display="none";
document.getElementById("modeMenu").style.display="block";

}

function backToMenu(){

document.getElementById("modeMenu").style.display="none";
document.getElementById("mainMenu").style.display="block";

}

function startSingle(){

document.getElementById("modeMenu").style.display="none";
document.getElementById("gameUI").style.display="block";

startGame();

}

/* Multiplayer placeholder */

function startMulti(){

alert("Coming Soon");

}


/* ===== GAME START ===== */

function startGame(){

snake=[{x:200,y:200}];

food={
x:100,
y:100
};

dx=20;
dy=0;

score=0;

document.getElementById("score").innerText=score;

clearInterval(game);

game=setInterval(draw,120);

}


/* ===== CONTROLS ===== */

document.addEventListener("keydown",changeDirection);

function changeDirection(e){

const key=e.keyCode;

if(key===37 && dx===0){dx=-20;dy=0;}
if(key===38 && dy===0){dx=0;dy=-20;}
if(key===39 && dx===0){dx=20;dy=0;}
if(key===40 && dy===0){dx=0;dy=20;}

}


/* ===== GAME LOOP ===== */

function draw(){

ctx.clearRect(0,0,500,500);

moveSnake();
drawSnake();
drawFood();
checkCollision();

}


/* ===== GAME LOGIC ===== */

function moveSnake(){

const head={x:snake[0].x+dx,y:snake[0].y+dy};

snake.unshift(head);

if(head.x===food.x && head.y===food.y){

score++;

document.getElementById("score").innerText=score;

if(score>highScore){

highScore=score;

localStorage.setItem("snakeHighScore",highScore);

document.getElementById("highScore").innerText=highScore;

}

food={
x:Math.floor(Math.random()*25)*20,
y:Math.floor(Math.random()*25)*20
};

}else{

snake.pop();

}

}


/* ===== DRAW FUNCTIONS ===== */

function drawSnake(){

ctx.fillStyle="#2eff71";

snake.forEach(part=>{

ctx.shadowColor="#00ff88";
ctx.shadowBlur=8;

ctx.fillRect(part.x,part.y,18,18);

ctx.shadowBlur=0;

});

}

function drawFood(){

ctx.fillStyle="#d4af37";

ctx.beginPath();
ctx.arc(food.x+10,food.y+10,8,0,Math.PI*2);
ctx.fill();

}


/* ===== COLLISION ===== */

function checkCollision(){

const head=snake[0];

if(
head.x<0 ||
head.y<0 ||
head.x>=500 ||
head.y>=500
){

alert("Game Over! Your score: " + score);

clearInterval(game);

document.getElementById("gameUI").style.display="none";
document.getElementById("mainMenu").style.display="block";

}

}