function charsToString(ch1, ch2, ch3) {
    const lst = ch1 + ch2 + ch3
    const result = []
    for (const ch of lst) {
        result.push(ch);
    }
    result.reverse();
    console.log(result.join(" "));
}

charsToString("a", "b", "c")