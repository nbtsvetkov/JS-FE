function roadRadar(speed, area) {
    const allowed = {"motorway": 130, "interstate": 90, "city": 50, "residential": 20}
    const speedLimit = allowed[area]

    if (speed <= speedLimit) {
        console.log(`Driving ${speed} km/h in a ${speedLimit} zone`)
    } else {
        let difference = speed - allowed[area];
        let status
        if (difference <= 20) {
            status = "speeding";
        } else if (difference <= 40) {
            status = "excessive speeding"
        } else {
            status = "reckless driving"
        }

        console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimit} - ${status}`)
    }

}

roadRadar(200, "motorway")