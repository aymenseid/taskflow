
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Get input values
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Check password length
        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        // Check password matching
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Get existing users
        const users = JSON.parse(localStorage.getItem("users")) || [];

        // Check existing email
        const userExists = users.some(function(user) {
            return user.email === email;
        });

        if (userExists) {
            alert("This email is already registered!");
            return;
        }

        // Create user
        const newUser = {
            id: Date.now(),
            fullName: fullName,
            email: email
        };

        // Save account information for this frontend demo
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");

        // Go to login page
        window.location.href = "login.html";

    });

}

const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {

    forgotForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("forgotEmail")
            .value.trim().toLowerCase();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = users.some(function(user) {
            return user.email === email;
        });

        if (!userExists) {
            alert("If an account exists for this email, reset instructions will be sent.");
            return;
        }

        // Temporary frontend demonstration
        alert("Your account was found! Password recovery will be connected to email later.");

        forgotForm.reset();

    });

}
