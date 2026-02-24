const biggerBtn = document.getElementById("biggerBtn");

function alertUser() {
    alert("Hello, world!");
    document.getElementById("inputText").style.fontSize = "24pt";
}

function changeStyle() {
    const textArea = document.getElementById("inputText");
    const isFancy = document.getElementById("fancy").checked;

    if (isFancy) {
        alert("Adding fancy styles");
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        alert("Removing styles");
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function moo() {
    var textArea = document.getElementById("inputText");
    var text = textArea.value.toUpperCase();
    var parts = text.split(".");
    text = parts.join("-Moo.");
    textArea.value = text;
}