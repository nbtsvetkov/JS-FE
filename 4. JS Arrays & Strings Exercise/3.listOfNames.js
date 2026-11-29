function listOfNames(names) {
    let sortedNames = names.toSorted((a,b) => a.localeCompare(b))
    for (let i =1; i <= sortedNames.length; i++) {
        console.log(`${i}.${sortedNames[i-1]}`)
    }
}

listOfNames(["John", "bob", "Christina", "Ema"])