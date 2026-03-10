let coinFlip;

// Do while to start the game
do {
    // Generate a random 0 or 1
    coinFlip = Math.round(Math.random());

    // Displays the resutls until a "Tails" is flipped
    if (coinFlip === 0) {
        console.log("Heads");
    } else {
        console.log("Tails");
    }

} while (coinFlip === 0); 