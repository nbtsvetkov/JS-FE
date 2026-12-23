document.addEventListener("DOMContentLoaded", solve);

function solve() {
    const inputEmail = document.getElementById("email");
    const regex = /^[a-z]+@[a-z]+\.[a-z]+$/g;

    inputEmail.addEventListener("change", (e) => {
        const email = inputEmail.value.trim();

        if (!regex.test(email)) {
            inputEmail.classList.add("error");
        } else {
            inputEmail.classList.remove("error");
        }
    });
}
