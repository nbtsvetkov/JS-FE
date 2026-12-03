function factorialDivision(n1, n2) {
    function factorial(number) {
        let fac = 1;
        for (let i = number; i > 1; i--) {
            fac *= i;
        }
        return fac;
    }

    const result = factorial(n1) / factorial(n2);

    console.log(result.toFixed(2));
}

factorialDivision(5, 2);
