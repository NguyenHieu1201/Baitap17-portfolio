function showTable() {
    let number = document.getElementById("number").value;
    let resultDiv = document.getElementById("result");

    resultDiv.innerHTML = "";

    if (number === "") {
        resultDiv.innerHTML = "Vui lòng nhập một số!";
        return;
    }

    for (let i = 1; i <= 10; i++) {
        resultDiv.innerHTML += 
            number + " x " + i + " = " + (number * i) + "<br>";
    }
}