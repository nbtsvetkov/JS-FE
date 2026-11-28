function sumDigits(input) {
    const number = String(input);
    let result = 0
    for (let x=0; x < number.length; x++) {
        result += Number(number[x])
    }

    console.log(result)
}

sumDigits(245678)