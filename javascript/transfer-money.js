// access the Send Now button
const transferBtn = document.getElementById('transfer-btn');

transferBtn.addEventListener('click', function () {
    // 1. get the user number
    const userNumber = getValueFromInput('transfer-number');
    // 1-1 ==> validation check up
    if (userNumber !== '01893032106') {
        alert('Your given number is invalid !!');
        return;
    }

    // 2. get the amount
    const amount = getValueFromInput('transfer-amount');

    // 3. get the current balance
    const currentBalance = getBalance();

    // 4. create new balance
    const newBalance = currentBalance - amount;

    // 2-1 ==> amount validation check up
    if (newBalance < 0) {
        alert('Invalid Amount !!');
        return;
    }

    // 5. get the pin code
    const pin = getValueFromInput('transfer-pin');
    if (pin === '1234') {
        alert(`Successfull transfer money ${amount}, at ${new Date()}`);
        setBalance(newBalance);

        // Add Transactions ==>

        // 1. access history container element
        const history = document.getElementById('history-container');
        // 2. create new card for history container
        const newHistory = document.createElement('div');
        // 3. add history into the new card 
        newHistory.innerHTML = `
            <div class="transaction-card p-5 bg-[#FFFFFF] rounded-xl">
                money transfer success, 
                account no: ${userNumber} 
                at ${new Date()}
            </div>
        `;
        // 4. append the new card into history container as a child card
        history.appendChild(newHistory);

        return;
    } else {
        alert(`Your given ${pin} code is invalid`);
        return;
    }
})