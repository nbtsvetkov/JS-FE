function printNth(array, n) {
    let newArray = []
    for (let i = 0; i < array.length; i += n) {
        newArray.push(array[i])
    }

    return newArray
}

//printNth(['5', '20', '31', '4', '20'], 2)
printNth(['dsa','asd', 'test', 'tset'], 2)
