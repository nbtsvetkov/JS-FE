function stringSub(word, text) {
    const words = text.toLowerCase().split(" ")

    if (words.includes(word.toLowerCase())) {
        console.log(word)

    } else {
        console.log(`${word} not found!`)
        
    }
}

stringSub('javascript','JavaScript is the best programming language')