function addItem() {
    const inputRef = document.getElementById("newItemText")
	const inputValue = inputRef.value

	if (inputValue.trim() === "") return;

	const ulItems = document.getElementById("items")

	const newItem = document.createElement("li")
	newItem.textContent = inputValue

	ulItems.appendChild(newItem)

	inputRef.value = ""
}
