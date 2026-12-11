function towns(arr) {
	const towns = []

	for (let el of arr) {
		let [town, latitude, longitude] = el.split(" | ")
		const townObj = {town, latitude: Number(latitude).toFixed(2), longitude: Number(longitude).toFixed(2)}
		towns.push(townObj)
	}

	towns.forEach((i) => console.log(i))
}

towns(['Sofia | 42.696552 | 23.32601',
'Beijing | 39.913818 | 116.363625']
)