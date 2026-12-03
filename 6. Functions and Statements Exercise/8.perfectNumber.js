function perfectNumber(num) {
    let sum = 0;

    let conditions = {
        perfect: `We have a perfect number!`,
        notPerfect: `It's not so perfect.`,
    };

    if (num <= 0) {
        console.log(conditions.notPerfect);
        return;
    }

    for (let i = 1; i <= num / 2; i++) {
        if (num % i === 0) {
            sum += i;
        }
    }

    if (sum === num) {
        console.log(conditions.perfect);
    } else {
        console.log(conditions.notPerfect);
    }
}

perfectNumber(0);
