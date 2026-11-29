function modern(input) {
    const regex = /#([a-zA-Z]+)/g;

    for (const m of input.matchAll(regex)) {
        console.log(m[1]);
    }
}

modern('Nowadays everyone uses # to tag a #special word in #socialMedia')