//Default Operator ||
// null || Initializer
const scores = JSON.parse(localStorage.getItem('scores')) || {
    wins: 0,
    lose: 0,
    tie: 0
}

let p2 = generateOpponent();

document.querySelector('.scores-label').innerHTML = `Wins: ${scores.wins}, Losses: ${scores.lose}, Ties: ${scores.tie}`;

function generateOpponent() {
    let randomNum = Math.random();
    let opponentPick = 1;

    if(randomNum >= 0.66) {
        opponentPick = 'paper';
    } else if(randomNum >= 0.33) {
        opponentPick = 'scissors';
    } else {
        opponentPick = 'rock';
    }

    return opponentPick;
}

function compareValues(p1, p2) {
    //Check for Win Conditions
    if((p1 === 'rock' && p2 === 'scissors') || 
        (p1 === 'scissors' && p2 === 'paper') || 
        (p1 === 'paper' && p2 === 'rock')) {
        scores.wins++;
        document.querySelector('.result-label').innerHTML = `You win.`;

    //Check for Lose Conditions
    } else if((p2 === 'rock' && p1 === 'scissors') || 
                (p2 === 'scissors' && p1 === 'paper') || 
                (p2 === 'paper' && p1 === 'rock')) {
        scores.lose++;
        document.querySelector('.result-label').innerHTML = `You loss.`;

    } else {
        scores.tie++;
        document.querySelector('.result-label').innerHTML = `You tied.`;
        
    }

    document.querySelector('.details-label').innerHTML = `You <img src=".\\images\\${p1}-emoji.png"><img src=".\\images\\${p2}-emoji.png">Computer. `;
    document.querySelector('.scores-label').innerHTML = `Wins: ${scores.wins}, Losses: ${scores.lose}, Ties: ${scores.tie}`;
    localStorage.setItem('scores', JSON.stringify(scores));
}

function resetScore(){
    scores.wins = 0;
    scores.tie = 0;
    scores.lose = 0;
    localStorage.removeItem('scores');
    document.querySelector('.result-label').innerHTML = ``;
    document.querySelector('.details-label').innerHTML = ``;
    document.querySelector('.scores-label').innerHTML = `Wins: ${scores.wins}, Losses: ${scores.lose}, Ties: ${scores.tie}`;
}