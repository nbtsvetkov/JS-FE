function addressBook(arr) {
	 const addBook = {}

	 for (let el of arr) {
		const [name, addr] = el.split(":")
		addBook[name] = addr
	 }

	 const sortedAddBook = Object.entries(addBook).sort((a, b) => a[0].localeCompare(b[0]))

	 for (let [person, add] of sortedAddBook) {
		console.log(`${person} -> ${add}`)
	 }
}

addressBook(['Bob:Huxley Rd',
'John:Milwaukee Crossing',
'Peter:Fordem Ave',
'Bob:Redwing Ave',
'George:Mesta Crossing',
'Ted:Gateway Way',
'Bill:Gateway Way',
'John:Grover Rd',
'Peter:Huxley Rd',
'Jeff:Gateway Way',
'Jeff:Huxley Rd']

)