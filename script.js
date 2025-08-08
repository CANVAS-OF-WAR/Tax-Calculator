let taxAmount = 0;
let taxRate = 0;
let tax = document.getElementById('tax');
const input = document.getElementById('input');
const button = document.getElementById('button');

const Tax = (income) => {
    if (income <= 600000) {
        taxRate = '0%';
        taxAmount = 0;
    } else if (income <= 1200000) {
        taxRate = '5%';
        taxAmount = (income - 600000) * 0.05;
    } else if (income <= 2400000) {
        taxRate = '10%';
        taxAmount = (income - 1200000) * 0.10 + 30000;
    } else if (income <= 3000000) {
        taxRate = '15%';
        taxAmount = (income - 2400000) * 0.15 + 150000;
    } else {
        taxRate = '20%';
        taxAmount = (income - 3000000) * 0.20 + 240000;
    }
};

button.addEventListener('click', () => {
    const income = parseInt(input.value);
    if (!isNaN(income)) {
        Tax(income);
        tax.innerText = `Your tax is ${taxAmount} with a tax rate of ${taxRate}`;
    } else {
        tax.innerText = 'Please enter a valid number.';
    }
});