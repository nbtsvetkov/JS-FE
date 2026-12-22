function addItem() {
    const inputRef = document.getElementById("newItemText")
	const inputValue = inputRef.value

	if (inputValue.trim() === "") return;

	const ulItems = document.getElementById("items")

	const newItem = document.createElement("li")
	

	

	newItem.textContent = inputValue

	ulItems.appendChild(newItem)

	const deleteLink = document.createElement("a")
	deleteLink.href = "#"
	deleteLink.textContent = "[Delete]"

	newItem.appendChild(deleteLink)

	inputRef.value = ""

	deleteLink.addEventListener("click", function (e) {
		deleteLink.parentElement.remove()
	})
}
