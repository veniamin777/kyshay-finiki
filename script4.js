<input id="name" type="text" placeholder="Введите имя">
<input id="surname" type="text" placeholder="Введите фамилию">
<button onclick="checkName()">Проверить</button>

<script>
function checkName() {
    let name = document.getElementById("name").value;
    let surname = document.getElementById("surname").value;

    if (name === "") {
        alert("Введите имя!");
    } else {
        alert("Привет, " + name + " " + surname + "!");
    }
}
</script>