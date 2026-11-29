function reverseArray(n, elements) {
    let newArray = elements.slice(0, n)
    newArray.reverse()
    console.log(newArray.join(" "))
}

reverseArray(3, [10, 20, 30, 40, 50])