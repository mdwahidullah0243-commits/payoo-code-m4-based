const getBonusBtn = document.getElementById('bonus-btn');
const addMoneyElement = document.getElementById('add-money');
const bonusElement = document.getElementById('bonus');

getBonusBtn.addEventListener('click', function () {
    // 1. get the coupon code
    const coupon = getValueFromInput('coupon-code');
    // 1-1 ==> validate the coupon code 
    if (coupon === 'WELCOME50') {
        alert('Congratulations! You have get the bonus 50 tk');
        setBalance(50);

        bonusElement.classList.add('hidden');
        addMoneyElement.classList.remove('hidden');

        // Add Transactions ==>

        // 1. access history container element
        const history = document.getElementById('history-container');
        // 2. create new card for history container
        const newHistory = document.createElement('div');
        // 3. add history into the new card 
        newHistory.innerHTML = `
            <div class="transaction-card p-5 bg-[#FFFFFF] rounded-xl">
                Congratulations!! you have get 50 tk bonus,
                at ${new Date()}
            </div>
        `;
        // 4. append the new card into history container as a child card
        history.appendChild(newHistory);

        return;
    } else if (coupon === '') {
        alert('You want to get a bonus, can use coupon code');
        return;
    } else {
        alert('Oops!! your given code is invalid');
        return;
    }
})