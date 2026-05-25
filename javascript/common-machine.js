// machine --> value access from input
function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}

// machine --> access current balance and convert to number
function getBalance() {
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.textContent;
    return Number(balance);
}

// machine --> set balance
function setBalance(value) {
    const balanceElement = document.getElementById('balance');
    balanceElement.textContent = value;
}

// take id >> hide all accept clicked id >> show id
function showOnly(id) {
    // access all id section
    const addMoney = document.getElementById('add-money');
    const cashout = document.getElementById('cashout');
    const history = document.getElementById('history');
    const sendMoney = document.getElementById('send-money');
    const getBonus = document.getElementById('bonus');
    const payBill = document.getElementById('pay-bill');
    
    // hide all section
    addMoney.classList.add('hidden');
    cashout.classList.add('hidden');
    history.classList.add('hidden');
    sendMoney.classList.add('hidden');
    getBonus.classList.add('hidden');
    payBill.classList.add('hidden');

    // show the clicked id section
    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}