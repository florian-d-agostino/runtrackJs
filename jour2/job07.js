const themeToggleBtn = document.getElementById("toggle-theme");

function changeTheme() {

    if (document.body.className === "light") {
        document.body.className = "dark";
    } else {
        document.body.className = "light";
    }
}

themeToggleBtn.addEventListener("click", changeTheme);