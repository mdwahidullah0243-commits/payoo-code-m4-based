const cashoutBtn = document.getElementById('cashout-btn');

cashoutBtn.addEventListener('click', function () {
    // 1. get the agent number & validate
    const cashoutNumberInput = document.getElementById('cashout-number');
    const cashoutNumber = cashoutNumberInput.value;
    console.log(cashoutNumber)

    // 2. get the amount, validate, convert to number
    const cashoutAmountInput = document.getElementById('cashout-amount');
    const cashoutAmount = cashoutAmountInput.value;
    console.log(cashoutAmount);

    // 3. get the current balance, validate, convert to number
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log(balance);

    // 4. calculate new balance
    // const newBalance = Number(balance) - Number(cashoutAmount);
    // console.log(newBalance);

    // if(newBalance < 0) {
    //     alert('Invalid Amount!');
    // }

    if (cashoutNumber === '01893032106') {

        // 5. get the pin & verify
        const cashoutPinInput = document.getElementById('cashout-pin');
        const cashoutPin = cashoutPinInput.value;

        if (cashoutPin === '1234') {
            if (Number(cashoutAmount) <= Number(balance) && Number(cashoutAmount) > 0) {
                const newBalance = Number(balance) - Number(cashoutAmount);
                balanceElement.textContent = newBalance;

                // Add Transactions ==>

                // 1. access history container element
                const history = document.getElementById('history-container');
                // 2. create new card for history container
                const newHistory = document.createElement('div');
                // 3. add history into the new card 
                newHistory.innerHTML = `
                    <div class="transaction-card p-5 bg-[#FFFFFF] rounded-xl">
                        Add money success 
                        from ${bankAccount}, account no: ${bankAccountNumber} 
                        at ${new Date()}
                    </div>
                `;
                // 4. append the new card into history container as a child card
                history.appendChild(newHistory);
            } else {
                alert('Invalid Amount!');
                return;
            }
        } else {
            alert('Invalid Your Pin!!');
            return;
        }

    } else {
        alert('Invalid Number!');
        return;
    }

    // // 5. get the pin & verify
    // const cashoutPinInput = document.getElementById('cashout-pin');
    // const cashoutPin = cashoutPinInput.value;

    // if (cashoutPin === '1234') {
    //     alert('Successfully withdraw out');
    // } else {
    //     alert('Invalid Your Pin!!');
    // }

    // 5-1. true: show an alert > set balance
    // 5-2. false: show an error > set balance
})