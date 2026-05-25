const cashoutBtn = document.getElementById('cashout-btn');

cashoutBtn.addEventListener('click', function () {
    // 1. get the agent number & validate
    const cashoutNumber = getValueFromInput('cashout-number');
    console.log(cashoutNumber)

    // 2. get the amount, validate, convert to number
    const cashoutAmount = getValueFromInput('cashout-amount');
    console.log(cashoutAmount);

    // 3. get the current balance, validate, convert to number
    const balanceElement = document.getElementById('balance');
    const currentBalance = getBalance();
    console.log(currentBalance);

    if(cashoutNumber.length !== 11) {
        alert('Invalid Cashout Number');
        return;
    }

    const newBalance = currentBalance - Number(cashoutAmount);
    console.log(newBalance);

    if(newBalance < 0) {
        alert('Invalid Amount');
        return;
    }

    const pin = getValueFromInput('cashout-pin');
    console.log(pin);
    
    if(pin === '1234') {
        alert('Cashout Successfull');
        setBalance(newBalance);

        // Add Transactions ==>

        // 1. access history container element
        const history = document.getElementById('history-container');
        // 2. create new card for history container
        const newHistory = document.createElement('div');
        // 3. add history into the new card 
        newHistory.innerHTML = `
            <div class="transaction-card p-5 bg-[#FFFFFF] rounded-xl">
                cashout success, 
                account no: ${cashoutNumber} 
                at ${new Date()}
            </div>
        `;
        // 4. append the new card into history container as a child card
        history.appendChild(newHistory);

        return;
    } else {
        alert('Invalid cashout pin number!');
        return;
    }
})