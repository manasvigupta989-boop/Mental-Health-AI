// Login Button
document.querySelector(".login").addEventListener("click", function () {
    alert("Login page will open.");
});

// Get Started Button
document.querySelector(".start").addEventListener("click", function () {
    alert("Welcome to MindCare AI!");
});

// Explore Features Button
document.querySelector(".secondary").addEventListener("click", function () {
    document.querySelector(".features").scrollIntoView({
        behavior: "smooth"
    });
});