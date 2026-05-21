const num1 = document.getElementById("num1")

const num2 = document.getElementById("num2")

const result = document.getElementById("result")

const plus = document.getElementById("plus")

const minus = document.getElementById("minus")

const multiply = document.getElementById("multiply")

const divide = document.getElementById("divide")

plus.addEventListener("click", function() {

    const number1 = Number(num1.value)

    const number2 = Number(num2.value)

    result.textContent = number1 + number2

})

minus.addEventListener("click", function() {

    const number1 = Number(num1.value)

    const number2 = Number(num2.value)

    result.textContent = number1 - number2

})

multiply.addEventListener("click", function() {

    const number1 = Number(num1.value)

    const number2 = Number(num2.value)

    result.textContent = number1 * number2

})


divide.addEventListener("click", function() {

    const number1 = Number(num1.value)

    const number2 = Number(num2.value)

    result.textContent = number1 / number2

})