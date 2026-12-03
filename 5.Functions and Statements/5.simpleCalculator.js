function calculator(n1, n2, op) {
    const operations = {
        multiply: (n1, n2) => n1 * n2,
        divide: (n1,n2) => n1 / n2,
        add: (n1, n2) => n1 + n2,
        subtract: (n1, n2) => n1 - n2
    }

    console.log(operations[op](n1, n2))
}

calculator(40, 8, "divide")