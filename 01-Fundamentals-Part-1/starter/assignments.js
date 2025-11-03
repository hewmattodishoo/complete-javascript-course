'use strict';
/*
document.getElementById("submitBtn").addEventListener("click", () => {
    let age = document.getElementById("input").value
    const oldEnough = age >= 18;
    const yearsLeft = 18 - age;

    if (oldEnough) {
        console.log(`You can get a license`);
    } else {
        console.log(`You're too young, in ${yearsLeft} years you can get one`);
    }
});
*/

const calcAverage = (score1, score2, score3) => {
    const averageScore = (score1+score2+score3)/3
    
    return averageScore
}


const checkWinner = (scoreDolphins, scoreKoalas) => {
    if (scoreDolphins > scoreKoalas) {
        console.log(`Dolphins win ${scoreDolphins} vs ${scoreKoalas}`)
    }

    else if (scoreKoalas > scoreDolphins) {
        console.log(`Koalas win ${scoreKoalas} vs ${scoreDolphins}`)
    }
}

const scoreDolphins = calcAverage(44, 23, 71)
const scoreKoalas = calcAverage(65, 54, 49)

/*
console.log(scoreDolphins)
console.log(scoreKoalas)
*/