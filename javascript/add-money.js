const addMoneyBtn = document.getElementById('add-money-btn');

addMoneyBtn.addEventListener('click', function () {
    // 1. get bank account
    const bankAccount = getValueFromInput('add-money-bank');

    if (bankAccount === 'Select bank') {
        alert('Please select a Bank Account !!');
        return;
    }
    console.log(bankAccount);

    // 2. get bank account number
    const bankAccountNumber = getValueFromInput('add-money-number');
    console.log(bankAccountNumber);

    if (bankAccountNumber.length !== 11) {
        alert('Your Account number is invalid !!');
        return;
    }

    // 3. get ammount
    const currentMoneyToAdd = Number(getValueFromInput('add-money-amount'));
    console.log(currentMoneyToAdd);

    // 4. get pin
    const pin = getValueFromInput('add-money-pin');
    console.log(pin);

    if (pin === '1234') {
        alert(`Add money success from ${bankAccount} at ${new Date()}`);
        const newBalance = getBalance() + currentMoneyToAdd;

        console.log('added amount:', currentMoneyToAdd);
        console.log('new balance:', newBalance);

        setBalance(newBalance);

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

        return;
    } else {
        alert(`Your pin: ${pin} is invalid !!`);
        return;
    }
})