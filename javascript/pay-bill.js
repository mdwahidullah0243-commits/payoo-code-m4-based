const payBillBtn = document.getElementById('pay-bill-btn');

payBillBtn.addEventListener('click', function() {
    // 1. get the institution to pay bill
    const institution = getValueFromInput('pay-bill-institution');
    // 1-1 ==> validate the institution name
    if(institution === 'Select back') {
        alert('Please select an institution to pay bill !!');
        return;
    }

    // 2. get the biller number
    const billerNumber = getValueFromInput('pay-biller-number');
    // 2-1 ==> validate the biller number
    if(billerNumber.length !== 11) {
        alert('Your number is invalid !!');
        return;
    }

    // 3. get the amount to pay
    const amount = Number(getValueFromInput('pay-bill-amount'));
    const currentBalance = getBalance();
    const newBalance = currentBalance - amount;
    
    if(newBalance < 0) {
        alert('Your amount invalid !!');
        return;
    }

    // 4. get the pin code to validate account
    const pin = getValueFromInput('pay-biller-pin');
    if(pin === '1234') {
        alert(`Successfully!! paid the bill ${amount},
            Institution: ${institution},
            at ${new Date()}`);
        setBalance(newBalance);

        // Add Transactions ==>

        // 1. access history container element
        const history = document.getElementById('history-container');
        // 2. create new card for history container
        const newHistory = document.createElement('div');
        // 3. add history into the new card 
        newHistory.innerHTML = `
            <div class="transaction-card p-5 bg-[#FFFFFF] rounded-xl">
                Payment successfull, 
                Biller no: ${billerNumber} to Institution: ${institution}
                at ${new Date()}
            </div>
        `;
        // 4. append the new card into history container as a child card
        history.appendChild(newHistory);

        return;
    }
})