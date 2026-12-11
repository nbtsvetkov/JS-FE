function solve() {
    const cities = document.querySelectorAll("#towns li");
    const searchedText = document.querySelector("#searchText").value;
    const result = document.querySelector("#result");
    let counter = 0;

    for (let i = 0; i < cities.length; i++) {
        if (
            cities[i].textContent
                .toLowerCase()
                .includes(searchedText.toLowerCase())
        ) {
            cities[i].style.textDecoration = "underline";
            cities[i].style.fontWeight = "bold";
            cities[i].style.opacity = 1;
            counter += 1;
        } else {
            cities[i].style.textDecoration = "";
            cities[i].style.fontWeight = "";
            cities[i].style.opacity = 0.5;
        }
    }

    result.textContent = `${counter} matches found`;
}
