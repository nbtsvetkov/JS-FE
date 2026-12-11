function meetings(arr) {
	const appointments = {}

	for (let el of arr) {
		let [day, person] = el.split(" ")
		if (day in appointments){
			console.log(`Conflict on ${day}!`);
		} else {
			console.log(`Scheduled for ${day}`)
			appointments[day] = person
		}

	}

	for (let [key, value] of Object.entries(appointments)) {
		console.log(`${key} -> ${value}`)
	}
}

meetings(['Friday Bob',
'Saturday Ted',
'Monday Bill',
'Monday John',
'Wednesday George']
)