function revealWords(words, text) {
    let arrayOfWords = words.split(", ")
    for (let word of arrayOfWords) {
        let length = word.length
        let regex = new RegExp(`\\*{${length}}`);
        text = text.replace(regex, word)
    }

    return text
}

console.log(revealWords('great, learning','softuni is ***** place for ******** new programming languages'))