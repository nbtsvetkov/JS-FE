

function calculate(num1, num2, op) {
    const ops = {
        "+": (num1, num2) => num1 + num2,
        "-": (num1, num2) => num1 - num2,
        "*": (num1, num2) => num1* num2,
        "/": (num1, num2) => num1 / num2,
        "%": (num1, num2) => num1 % num2,
        "**": (num1, num2) => num1 ** num2,
    }

    const result = ops[op](num1, num2)
    return result
}

console.log(calculate(5, 6, "+"))