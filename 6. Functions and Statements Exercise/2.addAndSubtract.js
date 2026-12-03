function addAndSubtract(n1, n2, n3) {
    function sum(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    const result = subtract(sum(n1, n2), n3);
    console.log(result);
}
