function calculateTotal(subtotal) {
    const shipping = subtotal > 50 ? 0 : 5;
    const total = subtotal + shipping;
    return { total, shipping };
}

function handleCalculate() {
    let subtotal = Number(document.getElementById("subtotal").value);
    let resultDiv = document.getElementById("result");

    if (subtotal <= 0) {
        resultDiv.innerHTML = "Vui lòng nhập số tiền hợp lệ!";
        return;
    }

    let result = calculateTotal(subtotal);

    resultDiv.innerHTML =
        "Tổng đơn hàng: $" + subtotal + "<br>" +
        "Phí vận chuyển: $" + result.shipping + "<br>" +
        "<b>Tổng thanh toán: $" + result.total + "</b>";
}