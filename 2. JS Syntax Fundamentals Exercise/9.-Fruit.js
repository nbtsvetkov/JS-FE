function fruit(string, grams, p) {
    let kilograms = grams / 1000
    let price = p * kilograms

    let result = `I need $${price.toFixed(2)} to buy ${kilograms.toFixed(2)} kilograms ${string}.`
    return result
}

console.log(fruit("apple", 1563, 2.35))