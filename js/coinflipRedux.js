let coinFlip;

let numFlips = parseInt(prompt('How many times do you want to flip the coin?'))

// For loop that starts counting iterations at 0, goes to numFilps and increments by 1
for (let i = 0; i < numFlips; i++) {

    // For each iteration, assign a random value to coinFlip
    coinFlip = Math.round(Math.random())

    // Displays Coinflip resutls for each iteration
    if (coinFlip === 0) {
        console.log("Heads");
    } else {
        console.log("Tails")
    }
}
