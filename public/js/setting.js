const darkMode = document.getElementById("darkMode");

darkMode.addEventListener("change", () => {

    document.body.classList.toggle("dark-mode");

});

document.getElementById("logoutBtn").addEventListener("click", () => {

    alert("Logged Out Successfully");

    window.location.href = "login.html";

});