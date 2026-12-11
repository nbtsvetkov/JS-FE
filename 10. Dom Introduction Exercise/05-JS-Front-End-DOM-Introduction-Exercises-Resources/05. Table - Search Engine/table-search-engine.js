function solve() {
   const searchedItem = document.querySelector("#searchField").value.toLowerCase()
   const allItems = document.querySelectorAll("tbody tr")

	for (const row of allItems) {

		if (searchedItem === "") {
			break
		}

		if (row.textContent.toLowerCase().includes(searchedItem)) {
			row.classList.add("select");
		} else {
			row.classList.remove("select");
		}

		
	}
}