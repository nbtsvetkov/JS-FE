function convert(objJson) {
	let obj = JSON.parse(objJson);
	for (let [key, value] of Object.entries(obj)) {
		console.log(`${key}: ${value}`)
	}
}

convert('{"name": "George", "age": 40, "town": "Sofia"}')