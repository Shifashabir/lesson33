var value = 0;

function showValue() {
    document.getElementById("number").innerHTML = value;
}

function increase() {
    value = value + 1;
    document.getElementById("number").innerHTML = value;
}

function decrease() {
    value = value - 1;
    document.getElementById("number").innerHTML = value;
}

function reset() {
    value = 0;
    document.getElementById("number").innerHTML = value;
}

