function passwordValidator(password) {
    let validsymbols = false;
    let validLength = false;
    let validDigits = false;

    if (/^[a-zA-Z0-9]+$/.test(password)) {
        validsymbols = true;
    }
    if (password.length >= 6 && password.length <= 10) {
        validLength = true;
    }
    let digitCount = (password.match(/\d/g) || []).length;
    if (digitCount >= 2) {
        validDigits = true;
    }

    if (validsymbols && validLength && validDigits) {
        console.log("Password is valid");
    } else {
        if (!validLength) {
            console.log("Password must be between 6 and 10 characters");
        }

        if (!validsymbols) {
            console.log("Password must consist only of letters and digits");
        }
        if (!validDigits) {
            console.log("Password must have at least 2 digits");
        }
    }
}

passwordValidator("Pa$s$s");
