const loginForm =
    document.getElementById("loginForm");

const loginPage =
    document.getElementById("loginPage");

const dashboard =
    document.getElementById("dashboard");

const loginError =
    document.getElementById("loginError");

const logoutButton =
    document.getElementById("logoutButton");


/* =========================
   LOGIN
========================= */

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;


    /*
        DEMO ADMIN LOGIN

        Username: admin
        Password: 1234
    */


    if (
        username === "admin" &&
        password === "1234"
    ) {

        loginPage.style.display = "none";

        dashboard.style.display = "flex";

        loginError.textContent = "";

    }

    else {

        loginError.textContent =
            "Invalid username or password.";

    }

});


/* =========================
   LOGOUT
========================= */

logoutButton.addEventListener("click", function() {

    dashboard.style.display = "none";

    loginPage.style.display = "flex";

    document.getElementById("username").value = "";

    document.getElementById("password").value = "";

});


/* =========================
   MANAGEMENT
========================= */

function showSection(section) {

    alert(
        section +
        " Management\n\n" +
        "This is a frontend demonstration. " +
        "Database functionality can be connected later."
    );

}