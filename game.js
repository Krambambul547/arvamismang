let score = 0;
let playAgain = true;

console.log("Mäng algas! Ava brauseri konsool (F12), et näha abiteateid.");

while (playAgain) {
    const maxInput = prompt("Sisesta maksimaalne arv (nt 10, 50 või 100):");
    const maxNumber = Number(maxInput) || 10;

    const secretNumber = Math.floor(Math.random() * maxNumber) + 1;
    let roundPoints = 100;
    let guessedCorrectly = false;

    console.log(`Testimiseks: salajane arv on ${secretNumber} (vahemik 1–${maxNumber})`);

    while (!guessedCorrectly) {
        const guessInput = prompt(`Arva ära arv vahemikus 1 kuni ${maxNumber}:`);
        
        if (guessInput === null) {
            playAgain = false;
            break;
        }

        const guess = Number(guessInput);

        if (guess === secretNumber) {
            alert(`Õige! Arv oli ${secretNumber}. Teenisid selles voorus ${roundPoints} punkti!`);
            score += roundPoints;
            guessedCorrectly = true;
        } else if (guess < secretNumber) {
            alert("Liiga väike! Proovi uuesti.");
            roundPoints -= 10;
        } else {
            alert("Liiga suur! Proovi uuesti.");
            roundPoints -= 10;
        }
    }

    if (playAgain) {
        alert(`Sinu koguskoor on praegu: ${score} punkti.`);
        playAgain = confirm("Kas soovid uuesti mängida?");
    }
}

console.log(`Mäng läbi! Lõplik skoor: ${score}`);
