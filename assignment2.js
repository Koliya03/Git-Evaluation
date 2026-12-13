function CenteredHexagonalNumber(num) {
    for (let i = 0; i < 10; i++) {
        console.log("Input:", (i+1));
        num = num + (6 * i);
        console.log("Output:", num);
        console.log();
    }

}

CenteredHexagonalNumber(1);