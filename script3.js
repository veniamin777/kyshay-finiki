
function checkName() {
    let name = document.getElementById("name").value;
    if (name === "") {
        alert("Введите имя!");
    } else {
        alert("Привет, " + name);
    }
}
