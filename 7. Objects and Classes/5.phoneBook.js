function phoneBook(arr) {
	const contacts = {}

	for (let el of arr) {
		let [name, number] =  el.split(" ")
		contacts[name] = number
	}

	for ([name,number] of Object.entries(contacts)) {
		console.log(`${name} -> ${number}`);
		
	}
}

phoneBook(['Tim 0834212554',
 'Peter 0877547887',
 'Bill 0896543112',
 'Tim 0876566344']
)