function solve() {
    document.querySelector("#btnSend").addEventListener("click", onClick);

	if (document.querySelector("#inputs textarea").value.trim() !== "") {
        onClick();
    }

    function onClick() {
        const input = JSON.parse(
            document.querySelector("#inputs textarea").value
        );
        const restaurants = {};

        input.forEach((line) => addRestaurant(restaurants, line));

        const bestName = findBest(restaurants);
        const best = restaurants[bestName];

        document.querySelector("#bestRestaurant p").textContent =
            formatRestaurant(bestName, best);
        document.querySelector("#workers p").textContent =
            formatWorkers(best.workers);
    }

    function addRestaurant(restaurants, line) {
        const [resName, workersStr] = line.split(" - ");

        if (!restaurants[resName]) {
            restaurants[resName] = { workers: {}, average: 0, best: 0 };
        }

        const res = restaurants[resName];

        for (const w of workersStr.split(", ")) {
            const [name, salary] = w.split(" ");
            res.workers[name] = Number(salary);
        }

        res.average = getAverage(res.workers);
        res.best = getBestSalary(res.workers);
    }

    function getAverage(workers) {
        const salaries = Object.values(workers);
        return salaries.reduce((sum, s) => sum + s, 0) / salaries.length;
    }

    function getBestSalary(workers) {
        return Math.max(...Object.values(workers));
    }

    function findBest(restaurants) {
        let bestName = "";
        let bestAverage = -Infinity;

        for (const name in restaurants) {
            if (restaurants[name].average > bestAverage) {
                bestName = name;
                bestAverage = restaurants[name].average;
            }
        }

        return bestName;
    }

    function formatRestaurant(name, res) {
        return `Name: ${name} Average Salary: ${res.average.toFixed(2)} Best Salary: ${res.best.toFixed(2)}`;
    }

    function formatWorkers(workers) {
        return Object.entries(workers)
            .sort((a, b) => b[1] - a[1])
            .map(([name, salary]) => `Name: ${name} With Salary: ${salary}`)
            .join(" ");
    }
}