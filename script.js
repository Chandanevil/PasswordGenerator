
const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const strength = document.getElementById("strength");
const message = document.getElementById("message");

length.addEventListener("input", () => {
    lengthValue.textContent = length.value;
});

function randomIndex(max) {
    return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}

function generatePassword() {

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const nums = "0123456789";
    const symbols = "!@#$%^&*()_+-=";

    let selected = [];
    let allCharacters = "";

    if (document.getElementById("uppercase").checked) {
        selected.push(upper);
    }

    if (document.getElementById("lowercase").checked) {
        selected.push(lower);
    }

    if (document.getElementById("numbers").checked) {
        selected.push(nums);
    }

    if (document.getElementById("symbols").checked) {
        selected.push(symbols);
    }

    if (selected.length === 0) {
        message.textContent = "Select at least one option!";
        return;
    }

    const size = Number(length.value);

    if (selected.length > size) {
        message.textContent = "Increase password length!";
        return;
    }

    allCharacters = selected.join("");

    // Guarantee at least one character from each selected type
    let result = selected.map(set => set[randomIndex(set.length)]);

    // Fill remaining password length
    while (result.length < size) {
        result.push(allCharacters[randomIndex(allCharacters.length)]);
    }

    // Securely shuffle characters
    for (let i = result.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }

    password.value = result.join("");

    // Basic strength indicator
    let score = selected.length;

    if (size >= 12) score++;
    if (size >= 16) score++;

    if (score <= 2) {
        strength.textContent = "Password strength: Weak";
    } else if (score <= 3) {
        strength.textContent = "Password strength: Medium";
    } else {
        strength.textContent = "Password strength: Strong";
    }

    message.textContent = "Password generated successfully!";
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", async () => {

    if (!password.value) {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);
        message.textContent = "Password copied successfully!";
    } catch (error) {
        message.textContent = "Clipboard unavailable. Copy it manually.";
    }
});
const forgotPassword = document.getElementById("forgotPassword");

forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();

    alert("If you lost a generated password, it cannot be recovered. Generate a new one and save it securely.");
});
const websiteName = document.getElementById("websiteName");
const saveBtn = document.getElementById("saveBtn");
const savedPasswords = document.getElementById("savedPasswords");

// Load saved passwords
let passwordList = JSON.parse(
    localStorage.getItem("passwordList") || "[]"
);

// Display saved passwords
function displayPasswords() {
    savedPasswords.innerHTML = "";

    passwordList.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "saved-item";

        const name = document.createElement("strong");
        name.textContent = item.website;

        const password = document.createElement("p");
        password.textContent = "Password: " + item.password;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            passwordList.splice(index, 1);
            localStorage.setItem("passwordList", JSON.stringify(passwordList));
            displayPasswords();
        });

        div.append(name, password, deleteBtn);
        savedPasswords.appendChild(div);
    });
}

// Save password
saveBtn.addEventListener("click", () => {
    const website = websiteName.value.trim();
    const password = document.getElementById("password").value.trim();

    if (!website || !password) {
        alert("Enter a website name and password first!");
        return;
    }

    passwordList.push({
        website: website,
        password: password
    });

    localStorage.setItem("passwordList", JSON.stringify(passwordList));

    websiteName.value = "";
    alert("Password saved successfully!");
    displayPasswords();
});

// Show existing passwords when page loads
displayPasswords();