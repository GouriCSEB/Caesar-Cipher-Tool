function caesarCipher(text, shift, decrypt = false) {
    if (decrypt) shift = (26 - shift) % 26;
    let result = "";

    for (let char of text) {
        if (char >= 'A' && char <= 'Z') {
            result += String.fromCharCode((char.charCodeAt(0) - 65 + shift) % 26 + 65);
        } else if (char >= 'a' && char <= 'z') {
            result += String.fromCharCode((char.charCodeAt(0) - 97 + shift) % 26 + 97);
        } else {
            result += char;
        }
    }

    return result;
}

function encryptText() {
    const text = document.getElementById("inputText").value;
    const shift = parseInt(document.getElementById("shift").value);
    const encrypted = caesarCipher(text, shift);
    document.getElementById("resultText").innerText = encrypted;
}

function decryptText() {
    const text = document.getElementById("inputText").value;
    const shift = parseInt(document.getElementById("shift").value);
    const decrypted = caesarCipher(text, shift, true);
    document.getElementById("resultText").innerText = decrypted;
}
