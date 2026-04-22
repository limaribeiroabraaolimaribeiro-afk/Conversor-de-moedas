const convertButton = document.querySelector('.converte-button')
const currencySelect = document.querySelector('.currency-select')

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input").value.replace(",", ".")
    const inputNumber = parseFloat(inputCurrencyValue)

    const currencyValueToConvert = document.querySelector(".currency-value")
    const currencyValueToConverted = document.querySelector(".currency-value-dc")

    const dolarToday = 4.9
    const euroToday = 5.2

    if (isNaN(inputNumber)) {
        alert("Digite um valor válido")
        return
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputNumber)

    if (currencySelect.value === "dolar") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputNumber / dolarToday)
    }

    if (currencySelect.value === "euro") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputNumber / euroToday)
    }
}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.getElementById("currency-img")

    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./assets/estados-unidos (1) 1.png"
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/Design sem nome 3.png"
    }

    if (currencySelect.value === "bitcoin") {
    currencyName.innerHTML = "Bitcoin"
    currencyImg.src = "./assets/bitcoin 1.png"
}

if (currencySelect.value === "libra") {
    currencyName.innerHTML = "Libra Esterlina"
    currencyImg.src = "./assets/libra 1.png"
}

    convertValues()
}

currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)