// Tulemuste ja punktide muutujad (väärtus muutub mängu jooksul -> let)
let score = 0;
let playAgain = true;

console.log("Mäng algas! Ava brauseri konsool (F12), et näha abiteateid.");

// Välimine tsükkel: kordab mängu, kuni mängija soovib uuesti mängida
while (playAgain) {
    // LISAFUNKTSIOON: Mängija valib ise maksimaalse arvu
    const maxInput = prompt("Sisesta maksimaalne arv (nt 10, 50 või 100):");
    const maxNumber = Number(maxInput) || 10; // Kui jäetakse tühjaks, on vaikeväärtus 10

    // Arvuti valib juhusliku arvu vahemikus 1 kuni maxNumber
    const secretNumber = Math.floor(Math.random() * maxNumber) + 1;
    let roundPoints = 100; // Algpunktid igas voorus
    let guessedCorrectly = false;

    console.log(`Testimiseks: salajane arv on ${secretNumber} (vahemik 1–${maxNumber})`);

    // Sisemine tsükkel: küsib pakkumisi, kuni arv on ära arvatud
    while (!guessedCorrectly) {
        const guessInput = prompt(`Arva ära arv vahemikus 1 kuni ${maxNumber}:`);
        
        // Kui mängija vajutab "Cancel" (Loobu), katkestame mängu
        if (guessInput === null) {
            playAgain = false;
            break;
        }

        const guess = Number(guessInput);

        // Kontrollime pakkumist
        if (guess === secretNumber) {
            alert(`Õige! Arv oli ${secretNumber}. Teenisid selles voorus ${roundPoints} punkti!`);
            score += roundPoints;
            guessedCorrectly = true;
        } else if (guess < secretNumber) {
            alert("Liiga väike! Proovi uuesti.");
            roundPoints -= 10; // Vale vastus vähendab vooru punkte
        } else {
            alert("Liiga suur! Proovi uuesti.");
            roundPoints -= 10;
        }
    }

    // Küsime, kas mängija soovib uut vooru
    if (playAgain) {
        alert(`Sinu koguskoor on praegu: ${score} punkti.`);
        playAgain = confirm("Kas soovid uuesti mängida?");
    }
}

console.log(`Mäng läbi! Lõplik skoor: ${score}`);
