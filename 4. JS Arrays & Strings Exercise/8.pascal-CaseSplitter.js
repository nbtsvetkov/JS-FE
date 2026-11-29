function pascal(string) {
    let regex = /[A-Z][a-z]*/g;
    let allMatches = Array.from(string.matchAll(regex))
    console.log(allMatches.join(", "))
}

pascal("SplitMeIfYouCanHaHaYouCantOrYouCan")