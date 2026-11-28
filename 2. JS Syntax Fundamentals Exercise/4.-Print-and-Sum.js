function printAndSum(start, end) {
    const numbers = []
    let sum = 0

    for (x = start; x <= end; x++) {
        sum += x;
        numbers.push(x);
    }

    console.log(numbers.join(" "));
    console.log(`Sum: ${sum}`);
}

printAndSum(5,10)