function circleArea(input) {
    let result
    if (typeof(input) === "number") {
        result = Math.pow(input, 2) * Math.PI;
        result = result.toFixed(2)
    } else {
        result = `We can not calculate the circle area, because we receive a ${typeof(input)}.`
    }
    return result
}

console.log(circleArea(0))