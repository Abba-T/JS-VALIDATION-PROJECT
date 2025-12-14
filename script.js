// Full Name //
let fullName;
while (true) {
    fullName = prompt("Enter your full Name");
    if (fullName === null) {
        alert("Registration cancelled");
        throw "Cancelled"; // stops the script //
    }
    if (fullName.trim().split(" ").length >= 2) {
        break;
    } else {
        alert("Full Name must contain at least two words.");
    }
}

// Email //
let email;
while (true) {
    email = prompt("Enter your email address");
    if (email === null) {
        alert("Registration cancelled");
        throw "Cancelled";
    }
    if (email.includes("@") && email.includes(".")) {
        break;
    } else {
        alert("Invalid email address");
    }
}

// Password //
let password;
while (true) {
    password = prompt("Enter your password (min 8 chars, 1 uppercase, 1 number, 1 special character)");
    if (password === null) {
        alert("Registration cancelled");
        throw "Cancelled";
    }

    let hasUppercase = false;
    let hasNumber = false;
    let hasSpecialChar = false;

    for (let i = 0; i < password.length; i++) {
        let char = password[i];
        if (char >= "A" && char <= "Z") hasUppercase = true;
        if (char >= "0" && char <= "9") hasNumber = true;
        if (!char.match(/[A-Za-z0-9]/)) hasSpecialChar = true;
    }

    if (password.length >= 8 && hasUppercase && hasNumber && hasSpecialChar) {
        break;
    } else {
        alert("Password must be at least 8 characters, include 1 uppercase letter, 1 number, and 1 special character.");
    }
}

// Confirm Password //
let confirmpassword;
while (true) {
    confirmpassword = prompt("Confirm your password");
    if (confirmpassword === null) {
        alert("Registration cancelled");
        throw "Cancelled";
    }
    if (confirmpassword === password) {
        break;
    } else {
        alert("Passwords do not match.");
    }
}

// Age //
let age;
while (true) {
    age = prompt("Enter your age");
    if (age === null) {
        alert("Registration cancelled");
        throw "Cancelled";
    }
    if (Number(age) >= 18) {
        break;
    } else {
        alert("User must be 18 years or older");
    }
}

// Success message//
alert("Registration successful! Welcome, " + fullName + "!");
