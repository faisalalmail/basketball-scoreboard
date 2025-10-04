let homeScore = 0;
let guestScore = 0;
let hScoreBoard = document.getElementById("h-score");
let gScoreGoard = document.getElementById("g-score");

function addScore (points,side){
    if( side == 'h'){
        homeScore+= points;
        hScoreBoard.textContent = homeScore;
    }
    else {
        guestScore+= points;
        gScoreGoard.textContent = guestScore;
    }
}

function reset(){
    location.reload();
}