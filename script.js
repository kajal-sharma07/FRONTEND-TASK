
const password = document.getElementById("password");

const generateBtn = document.getElementById("generateBtn");

const copyBtn = document.getElementById("copyBtn");

const message = document.getElementById("message");


generateBtn.addEventListener("click", function () {

    let length = Number(document.getElementById("length").value);

    let uppercase = document.getElementById("uppercase").checked;
    let lowercase = document.getElementById("lowercase").checked;
    let numbers = document.getElementById("numbers").checked;
    let symbols = document.getElementById("symbols").checked;

    let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowerChars = "abcdefghijklmnopqrstuvwxyz";
    let numberChars = "0123456789";
    let symbolChars = "!@#$%^&*";

    let allChars = "";
    let result = "";

    if (length < 4 || length > 30 || !Number.isInteger(length)) {
        message.textContent = "Length must be between 4 and 30!";
        password.value = "";
        return;
    }

    if (uppercase) {
        allChars += upperChars;
        result += upperChars[Math.floor(Math.random() * upperChars.length)];
    }

    if (lowercase) {
        allChars += lowerChars;
        result += lowerChars[Math.floor(Math.random() * lowerChars.length)];
    }

    if (numbers) {
        allChars += numberChars;
        result += numberChars[Math.floor(Math.random() * numberChars.length)];
    }

    if (symbols) {
        allChars += symbolChars;
        result += symbolChars[Math.floor(Math.random() * symbolChars.length)];
    }

    if (allChars === "") {
        message.textContent = "Please select at least one option!";
        password.value = "";
        return;
    }

    while (result.length < length) {
        let randomIndex = Math.floor(Math.random() * allChars.length);

        result += allChars[randomIndex];
    }

    // Shuffle password characters
    result = result.split("").sort(() => Math.random() - 0.5).join("");

    password.value = result;

    message.textContent = "Password generated successfully!";

});


copyBtn.addEventListener("click", async function () {

    if (password.value === "") {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);
        message.textContent = "Password copied!";
    } catch (error) {
        message.textContent = "Copy failed. Try localhost or HTTPS.";
    }

});
