const baseUrl = "http://localhost:3030/jsonstore/movies/";

const titleField = document.querySelector("#title");
const directorField = document.querySelector("#director");
const yearField = document.querySelector("#year");
const addBtn = document.querySelector("#add-movie");
const editBtn = document.querySelector("#edit-movie");
const loadBtn = document.querySelector("#load-movies");
const movieList = document.querySelector("#movie-list");

let currentId = null;

loadBtn.addEventListener("click", loadMovies);
addBtn.addEventListener("click", addMovie);
editBtn.addEventListener("click", editMovie);

async function loadMovies() {
    const response = await fetch(baseUrl);
    const data = await response.json();

    movieList.innerHTML = "";
    editBtn.disabled = true;

    for (const movie of Object.values(data)) {
        const movieDiv = createElement("div", "", "movie");

        const contentDiv = createElement("div", "", "content");
        contentDiv.appendChild(createElement("p", movie.title));
        contentDiv.appendChild(createElement("p", movie.director));
        contentDiv.appendChild(createElement("p", movie.year));

        const buttonsDiv = createElement("div", "", "buttons-container");
        const changeBtn = createElement("button", "Change", "change-btn");
        const deleteBtn = createElement("button", "Delete", "delete-btn");
        buttonsDiv.appendChild(changeBtn);
        buttonsDiv.appendChild(deleteBtn);

        movieDiv.appendChild(contentDiv);
        movieDiv.appendChild(buttonsDiv);
        movieList.appendChild(movieDiv);

        changeBtn.addEventListener("click", () => {
            titleField.value = movie.title;
            directorField.value = movie.director;
            yearField.value = movie.year;
            currentId = movie._id;

            movieDiv.remove();
            editBtn.disabled = false;
            addBtn.disabled = true;
        });

        deleteBtn.addEventListener("click", async () => {
            await fetch(baseUrl + movie._id, { method: "DELETE" });
            loadMovies();
        });
    }
}

async function addMovie() {
    const title = titleField.value;
    const director = directorField.value;
    const year = yearField.value;

    if (title === "" || director === "" || year === "") {
        return;
    }

    clearFields();

    await fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, director, year }),
    });

    loadMovies();
}

async function editMovie() {
    const title = titleField.value;
    const director = directorField.value;
    const year = yearField.value;

    await fetch(baseUrl + currentId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, director, year, _id: currentId }),
    });

    clearFields();
    editBtn.disabled = true;
    addBtn.disabled = false;
    currentId = null;

    loadMovies();
}

function clearFields() {
    titleField.value = "";
    directorField.value = "";
    yearField.value = "";
}

function createElement(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;

    if (className) {
        el.classList.add(className);
    }

    return el;
}
