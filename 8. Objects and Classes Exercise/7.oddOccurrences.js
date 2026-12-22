function oddOccurrences(sentence) {
	const sentenceArray = sentence.toLowerCase().split(" ")
	const elementCount = {}
	const order = []

	for (let el of sentenceArray) {
		if (!(el in elementCount)) {
			order.push(el)
		}
		elementCount[el] = (elementCount[el] || 0) + 1
	}

	let result = []

	for (let el of order) {
		if (elementCount[el] % 2 !== 0) {
			result.push(el.toLowerCase())
		}
	}

	console.log(result.join(" "))
}

oddOccurrences('Java C# Php PHP Java PhP 3 C# 3 1 5 C#')