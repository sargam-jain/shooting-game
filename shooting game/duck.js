let ducks;
let duckCount = 1;
let duckNames = ["duck-left.gif","duck-right.gif"];
let duckWidth = 90;
let duckHeight = 93;

let gameWidth = window.screen.width;
let gameHeight = window.screen.height*3/4;
let duckVelocityX = 5;
let duckVelocityY = 5;
let score = 0;


window.onload = function(){
    setTimeout(duck,2000);
    setInterval(moveDucks,1000/60);

}
    



function duck(){
    ducks = [];
    duckCount = Math.floor(Math.random() * 2) + 1;
    
    for(let i=0;i<duckCount;i++){
        let duckName = duckNames[Math.floor(Math.random() * 2)];
        let duckImg = document.createElement("img");
        duckImg.src=duckName;
        duckImg.width = duckWidth;;
        duckImg.height = duckHeight;
        duckImg.draggable = false;
        duckImg.style.position = "absolute";
        duckImg.onclick = function() {
            const duckShoot = new Audio("duck-shot.mp3");
            duckShoot.play();
            score+=1;
            document.getElementById("score").innerHTML = score;
            document.body.removeChild(this);
            let remainingDuck = [];
            for(let i=0;i<ducks.length;i++){
                if(ducks[i].image != this){
                    remainingDuck.push(ducks[i]);

                }
            
            }
            ducks = remainingDuck;
            if(ducks.length == 0){
                dog();
            }
        }
        document.body.appendChild(duckImg);

        let duck = {
            image : duckImg,
            x:randomPos(gameWidth - duckWidth),
            y:randomPos(gameHeight - duckHeight),
            velocityX : duckVelocityX,
            velocityY : duckVelocityY,
        }
        duck.image.style.left = String(duck.x) + "px";
        duck.image.style.top = String(duck.y) + "px";
        if(duck.image.src.includes(duckNames[0])){
            duck.velocityX = -duck.velocityX;
        
        }
        ducks.push(duck);

    }
    
}

function moveDucks(){
    for(let i=0;i<ducks.length;i++){
        let duck = ducks[i];
        duck.x += duck.velocityX;
        if(duck.x < 0 || duck.x + duckWidth > gameWidth){
            duck.velocityX *= -1;
            if(duck.velocityX < 0){
                duck.image.src = duckNames[0];

            }else{
                duck.image.src = duckNames[1];
            }
        }
        duck.y += duck.velocityY;
        if(duck.y < 0 || duck.y + duckHeight > gameHeight){
            duck.velocityY *= -1;
        }
        duck.image.style.left = String(duck.x) + "px";
        duck.image.style.top = String(duck.y) + "px";

    }
}

function dog(){
    let dogImg = document.createElement("img");
    if(duckCount == 1){
        dogImg.src = "dog-duck1.png";
        dogImg.width  = 172;
    }else{
        dogImg.src = "dog-duck2.png";
        dogImg.width = 224;
    }
    dogImg.height = 152;
    dogImg.style.position = "fixed";
    dogImg.style.bottom = "0px";
    dogImg.style.left = "50%";
    document.body.appendChild(dogImg);

    const dogScore = new Audio("dog-score.mp3");
    dogScore.play();

    setInterval(function(){
        document.body.removeChild(dogImg);
        score = 0;
        document.getElementById("score").innerHTML = score;

        duck();
    }, 3000);

}
function randomPos(limit){
     return Math.floor(Math.random() * limit);
    
}
    


