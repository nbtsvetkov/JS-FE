function tracker(arr) {
	const searchedWords = arr.shift().split(" ")
	const allWords = arr
	let foundWords = {}

	for (let word of searchedWords) {
		foundWords[word] = 0
		for (let el of allWords) {
			if (word === el) {
				foundWords[word] += 1;
			}
		}
	}

	const sortedWords = Object.entries(foundWords).sort((a, b) => b[1] - a[1])

	sortedWords.forEach(w => console.log(`${w[0]} - ${w[1]}`))
}

tracker([
'this sentence', 
'In', 'this', 'sentence', 'you', 'have', 'to', 'count', 'the', 'occurrences', 'of', 'the', 'words', 'this', 'and', 'sentence', 'because', 'this', 'is', 'your', 'task'
]
)