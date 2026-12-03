function loadingBar(num) {
    let result = "";
    if (num === 100) {
        result = "100% Complete!\n[%%%%%%%%%%]";
    } else {
        let percent = num / 10;
        result = `${num}% [${"%".repeat(percent)}${".".repeat(10 - percent)}]\nStill loading...`;
    }
    console.log(result);
}

loadingBar(33);
