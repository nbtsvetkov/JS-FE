window.addEventListener("load", solve);

function solve() {
    const nameField = document.querySelector("#name");
    const locationField = document.querySelector("#location");
    const genderField = document.querySelector("#gender");
    const createBtn = document.querySelector("#create-btn");
    const preparingList = document.querySelector("#preparing-list");
    const characterList = document.querySelector("#character-list");

    createBtn.addEventListener("click", () => {
        let name = nameField.value;
        let location = locationField.value;
        let gender = genderField.value;

        if (name === "" || location === "" || gender === "") {
            return;
        }

        const li = document.createElement("li");
        li.classList.add("creating");

        const article = document.createElement("article");
        article.appendChild(createElement("h4", name));
        article.appendChild(createElement("p", location));
        article.appendChild(createElement("p", gender));

        const editBtn = createElement("button", "Edit");
        editBtn.classList.add("action-btn", "edit");

        const doneBtn = createElement("button", "Done");
        doneBtn.classList.add("action-btn", "done");

        li.appendChild(article);
        li.appendChild(editBtn);
        li.appendChild(doneBtn);
        preparingList.appendChild(li);

        createBtn.disabled = true;
        nameField.value = "";
        locationField.value = "";
        genderField.value = "";

        editBtn.addEventListener("click", () => {
            nameField.value = name;
            locationField.value = location;
            genderField.value = gender;

            li.remove();
            createBtn.disabled = false;
        });

        doneBtn.addEventListener("click", () => {
            editBtn.remove();
            doneBtn.remove();

            characterList.appendChild(li);
            createBtn.disabled = false;
        });
    });

    function createElement(tag, text) {
        const el = document.createElement(tag);
        el.textContent = text;
        return el;
    }
}
