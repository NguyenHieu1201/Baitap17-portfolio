window.onload = function () {
    let arr = [1, 5, 10, 2];
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    document.getElementById("sumResult").innerText =
        "Tổng mảng là: " + sum;
};