function sum(number) {
    let summOdd = 0;
    let sumEven = 0;

    let string = String(number);
    for (let ch of string) {
        if (Number(ch) % 2 === 0) {
            sumEven += Number(ch);
        } else {
            summOdd += Number(ch);
        }
    }
    console.log(`Odd sum = ${summOdd}, Even sum = ${sumEven}`);
}

sum(3495892137259234);
D