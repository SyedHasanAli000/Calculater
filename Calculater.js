let num1Input = document.getElementById("num1");
let num2Input = document.getElementById("num2");
let resultSpan = document.getElementById("result");
let clearBtn = document.getElementById("clearBtn");

document.getElementById("addBtn").addEventListener("click", function() {
    let num1 = parseFloat(num1Input.value);
    let num2 = parseFloat(num2Input.value);
    if (!isNaN(num1) && !isNaN(num2)) {
        resultSpan.textContent = num1 + num2;
    } else {
        resultSpan.textContent = "Invalid input";
    }
});

document.getElementById("subtractBtn").addEventListener("click", function() {
    let num1 = parseFloat(num1Input.value);
    let num2 = parseFloat(num2Input.value);
    if (!isNaN(num1) && !isNaN(num2)) {
        resultSpan.textContent = num1 - num2;
    } else {
        resultSpan.textContent = "Invalid input";
    }
});

document.getElementById("multiplyBtn").addEventListener("click", function() {
    let num1 = parseFloat(num1Input.value);
    let num2 = parseFloat(num2Input.value);
    if (!isNaN(num1) && !isNaN(num2)) {
        resultSpan.textContent = num1 * num2;
    } else {
        resultSpan.textContent = "Invalid input";
    }
});

document.getElementById("divideBtn").addEventListener("click", function() {
    let num1 = parseFloat(num1Input.value);
    let num2 = parseFloat(num2Input.value);
    if (!isNaN(num1) && !isNaN(num2) && num2 !== 0) {
        resultSpan.textContent = num1 / num2;
    } else {
        resultSpan.textContent = "Invalid input or division by zero";
    }
});

clearBtn.addEventListener("click", function() {
    num1Input.value = "";
    num2Input.value = "";
    resultSpan.textContent = "";
});