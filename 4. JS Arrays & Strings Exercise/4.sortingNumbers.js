function sortingNumbers(array) {
    let sortedNumbers = array.toSorted((a,b) => a-b)
    let newArray = []
    for (let i=0; i < array.length; i++) {
        if (i % 2 === 0) {
            newArray.push(sortedNumbers.shift())
        } else {
            newArray.push(sortedNumbers.pop())
        }
    }
    return newArray
}

sortingNumbers([1, 65, 3, 52, 48, 63, 31, -3, 18, 56])