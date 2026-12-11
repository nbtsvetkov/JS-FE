function movieLibrary(arr) {
    const library = [];

    for (let el of arr) {
        let details = el.split(" ");
        if (details[0] === "addMovie") {
            details.shift();
            let movieName = details.join(" ");
            let movie = { name: movieName };
            library.push(movie);
        } else if (details.includes("directedBy")) {
            setProperty(details, "directedBy", "director");
        } else if (details.includes("onDate")) {
            setProperty(details, "onDate", "date");
        }
    }

    for (let movie of library) {
        if (movie.name && movie.date && movie.director) {
            console.log(JSON.stringify(movie));
        }
    }

	function setProperty(details, keyword, field) {
		let idx = details.indexOf(keyword);
		let movieName = details.slice(0, idx).join(" ");
		let info = details.slice(idx + 1).join(" ");

		const movie = library.find((m) => m.name === movieName);

		if (movie) {
                movie[field] = info;
            }
}

}

movieLibrary([
    "addMovie Fast and Furious",
    "addMovie Godfather",
    "Inception directedBy Christopher Nolan",
    "Godfather directedBy Francis Ford Coppola",
    "Godfather onDate 29.07.2018",
    "Fast and Furious onDate 30.07.2018",
    "Batman onDate 01.08.2018",
    "Fast and Furious directedBy Rob Cohen",
]);
