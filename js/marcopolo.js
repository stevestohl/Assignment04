for (let i = 0 ; i <= 100 ; i ++) {
    if ( i% 3 === 0 && i %5 === 0 ) {
        console.log("Marco! Polo!");
    } else if ( i % 3 === 0) {
        console.log("Marco!");
    } else if ( i % 5 === 0) {
        console.log("Plolo!");
    } else {
        console.log(i)
    }


}