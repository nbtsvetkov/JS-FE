function deleteByEmail() {
    const inputRef = document.querySelector("input")
	const searchedEmail = inputRef.value.trim()
	const result = document.querySelector("#result")

	const allMails = document.querySelectorAll("tbody tr td:nth-child(2)")
	let found = false
	for (let email of allMails) {
		if (email.textContent === searchedEmail) {
			email.parentElement.remove()
			found = true;
			inputRef.value = ""
			break
		}
	}

	if (!found) {
		result.textContent = "Not found."
	} else {
		result.textContent = "Deleted."
	}


}
