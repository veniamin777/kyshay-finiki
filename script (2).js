const themeBtn = document.getElementById("themebtn");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
}

themeBtn.onclick = () => {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {    
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
};