
let dark = false;

document.getElementById("themeBtn").onclick = function() {
    if (!dark) {
        document.body.style.background = "black";
        document.body.style.color = "white";
        dark = true;
    } else {
        document.body.style.background = "white";
        document.body.style.color = "black";
        dark = false;
    }
};