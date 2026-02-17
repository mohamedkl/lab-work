document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('passwordInput');
    const togglePassword = document.getElementById('togglePassword');
    const validateBtn = document.getElementById('validateBtn');
    const message = document.getElementById('message');
    const lengthReq = document.getElementById('lengthReq');
    
    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Update eye icon
        const eyeIcon = togglePassword.querySelector('.eye-icon');
        if (type === 'text') {
            eyeIcon.innerHTML = `
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
            `;
        } else {
            eyeIcon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            `;
        }
    });
    
    // Real-time validation feedback
    passwordInput.addEventListener('input', function() {
        const password = passwordInput.value;
        updateRequirements(password);
    });
    
    function updateRequirements(password) {
        // Check length requirement
        if (password.length >= 8) {
            lengthReq.classList.add('met');
        } else {
            lengthReq.classList.remove('met');
        }
    }
    
    // Validate button click
    validateBtn.addEventListener('click', function() {
        const password = passwordInput.value;
        
        if (password.length === 0) {
            showMessage('Please enter a password', 'error');
            shakeInput();
            return;
        }
        
        if (password.length >= 8) {
            showMessage("That's right! Your password meets the requirements.", 'success');
            celebrateSuccess();
        } else {
            showMessage('Try again! Password must be at least 8 characters.', 'error');
            shakeInput();
        }
    });
    
    // Enter key support
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            validateBtn.click();
        }
    });
    
    function showMessage(text, type) {
        message.textContent = text;
        message.className = `message ${type}`;
        
        // Trigger animation
        setTimeout(() => {
            message.classList.add('show');
        }, 10);
        
        // Hide message after 3 seconds
        setTimeout(() => {
            message.classList.remove('show');
        }, 3000);
    }
    
    function shakeInput() {
        passwordInput.classList.add('shake');
        setTimeout(() => {
            passwordInput.classList.remove('shake');
        }, 500);
    }
    
    function celebrateSuccess() {
        // Add a little celebration animation
        validateBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            validateBtn.style.transform = 'scale(1)';
        }, 200);
        
        // Clear input after successful validation
        setTimeout(() => {
            passwordInput.value = '';
            updateRequirements('');
        }, 2000);
    }
});
