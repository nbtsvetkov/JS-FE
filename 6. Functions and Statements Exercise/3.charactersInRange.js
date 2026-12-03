function charInRange(ch1, ch2) {
    const start = ch1.charCodeAt(0);
    const end = ch2.charCodeAt(0);
    const chars = [];

    if (start < end) {
        for (let i = start + 1; i < end; i++) {
        chars.push(String.fromCharCode(i));
    }
    } else {
        for (let i = end + 1; i < start; i++)
            chars.push(String.fromCharCode(i)
        )
    }

    

    console.log(chars.join(" "))
}

charInRange('C','#')