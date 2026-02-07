document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('registrationForm');
    const birthDateInput = document.getElementById('birthDate');
    
    // NO FUTURE DATE
    const today = new Date().toISOString().split("T")[0];
    birthDateInput.setAttribute("max", today);

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let isValid = true;
        const username = document.getElementById('username');
        const contact = document.getElementById('contactNumber');
        const password = document.getElementById('password');
        const confirmPass = document.getElementById('confirmPassword');
        const email = document.getElementById('email');

        const inputs = form.querySelectorAll('.form-control');
        inputs.forEach(input => input.classList.remove('is-invalid'));

        // 2. USERNAME VALIDATION 
        const usernameRegex = /^[A-Za-z]+$/;
        if (!usernameRegex.test(username.value)) {
            username.classList.add('is-invalid');
            alert("Username must contain letters only (no spaces or symbols).");
            isValid = false;
        }

        // 3. CONTACT NUMBER VALIDATION 
        const contactRegex = /^[0-9]{10,15}$/;
        if (!contactRegex.test(contact.value)) {
            contact.classList.add('is-invalid');
            alert("Contact number must be numbers only and between 10-15 digits.");
            isValid = false;
        }

        // 4. EMAIL VALIDATION 
        if (!email.value.includes('@')) {
            email.classList.add('is-invalid');
            alert("Please enter a valid email address.");
            isValid = false;
        }

        // 5. PASSWORD MATCH VALIDATION
        if (password.value !== confirmPass.value) {
            confirmPass.classList.add('is-invalid');
            alert("Passwords do not match!");
            isValid = false;
        }

        // IF ALL GOOD
        if (isValid && form.checkValidity()) {
            alert("Welcome to the Kuromi crew! Registration successful.");
            form.submit();
        } else {
            form.reportValidity();
        }
    });
});