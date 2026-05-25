const loginBtn = document.getElementById('login-btn');

loginBtn.addEventListener('click', function() {
    // 1. get the mobile number input
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    // 2. get the pin input
    const passwordInput = document.getElementById('input-password');
    const password = passwordInput.value;
    console.log(password)

    // 3. match the mobile number and pin number
    if(contactNumber === '01893032106' && password === '1234') {
        // 3-1. true: alert >>> hompage
        window.location.assign('../homepage.html');
    } else {
        // 3-2. false: alert>> wrong press key
        alert('login failed!');
        return;
    }
});