function extract(content) {
    const allText = document.getElementById(content).textContent
	const regex = /(?<=\()[^)]+(?=\))/g
	
	const matches = Array.from(allText.match(regex) || [])
	
	const result = matches.join("; ")
	return result
}

