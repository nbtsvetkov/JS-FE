function toggle() {
    const button = document.querySelector(".button");
    const paragraph = document.querySelector("#extra");
    let buttonText = button.textContent;

    if (buttonText === "More") {
        button.textContent = "Less";
        paragraph.style.display = "block";
    } else {
		button.textContent = "More";
        paragraph.style.display = "none";
	}
}
