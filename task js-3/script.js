let priceInput = document.querySelector(".price")
let discountInput = document.querySelector(".discount")
let resultBox = document.querySelector(".btn")

function calculate() {

    let price = Number(priceInput.value)
    let discount = Number(discountInput.value)

    let discountAmount = price * discount / 100

    let finalPrice = price - discountAmount

    document.querySelector(".cost").innerHTML = finalPrice
    

}
