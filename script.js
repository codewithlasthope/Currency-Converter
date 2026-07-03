const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertedAmount = document.getElementById("convertedAmount");
const convertBtn = document.getElementById("convertBtn");

let rates = {};
let isTyping = true;

async function getCurrencies() {
    try {
        let response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        let data = await response.json()
        rates = data.rates;
        let currencies = Object.keys(data.rates);
        fromCurrency.innerHTML = '';
        toCurrency.innerHTML = '';

        currencies.forEach(currency => {
            let option1 = document.createElement('option');
            let option2 = document.createElement('option')
            option1.value = option2.value = currency
            option1.textContent = option2.textContent = currency
            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);
        })
        fromCurrency.value = 'USD';
        toCurrency.value = 'BDT';
        convertCurrency();
    } catch (error) {
        console.error('Error: ', error);
    }   
}
getCurrencies();

async function convertCurrency() {
    let fromCurrencyValue = fromCurrency.value;
    let toCurrencyValue = toCurrency.value;
    let rate = rates[toCurrencyValue] / rates[fromCurrencyValue];
    
    if (isTyping) { 
        let amountValue = parseFloat(amount.value);

        if (!amountValue || amountValue <= 0) {
        convertedAmount.value = "";
        return;
        }
        let result = amountValue * rate;
        convertedAmount.value = result.toFixed(2);
    }
    else {
        let convertedAmountValue = parseFloat(convertedAmount.value);

        if (!convertedAmountValue || convertedAmountValue <= 0) {
        amount.value = "";
        return;
        }
        let result = convertedAmountValue / rate;
        amount.value = result.toFixed(2);
    }
    // let rate = rates[toCurrencyValue] / rates[fromCurrencyValue];
    
    
}

function swapCurrencies() {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
}
// convertBtn.addEventListener('click', convertCurrency);
amount.addEventListener('input', ()=> {
    isTyping = true;
    convertCurrency();
});
convertedAmount.addEventListener('input', ()=> {
    isTyping = false;
    convertCurrency();
});
fromCurrency.addEventListener('change', convertCurrency);
toCurrency.addEventListener('change', convertCurrency);