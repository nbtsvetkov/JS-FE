function colorize() {
    let elements = document.querySelectorAll("tbody tr:nth-child(even)");

    for (let el of elements) {
        el.style.backgroundColor = "teal";
    }
}
