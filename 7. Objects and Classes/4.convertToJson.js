function toJSON(name, lastName, hairColor) {
	const newObj = {
		name,
		lastName,
		hairColor
	}

	const newJSON = JSON.stringify(newObj)
	console.log(newJSON)
}

toJSON('George', 'Jones', 'Brown')