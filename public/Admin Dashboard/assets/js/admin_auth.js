// admin_auth.js - Admin authentication functionality

document.addEventListener('DOMContentLoaded', function() {
    // Password toggle functionality
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('admin-password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                passwordInput.type = 'text';
                this.innerHTML = '<i class="ri-eye-line"></i>';
            } else {
                passwordInput.type = 'password';
                this.innerHTML = '<i class="ri-eye-off-line"></i>';
            }
        });
    }

    // Form submission handling
    const loginForm = document.getElementById('admin-login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('admin-username').value;
            const password = document.getElementById('admin-password').value;
            const twoFACode = document.getElementById('admin-2fa').value;
            
            // Basic validation
            if (!username || !password || !twoFACode) {
                alert('Please fill in all fields');
                return;
            }
            
            if (twoFACode.length !== 6 || !/^\d+$/.test(twoFACode)) {
                alert('Please enter a valid 6-digit 2FA code');
                return;
            }
            
            // Simulate authentication (in a real app, this would be an AJAX call)
            authenticateAdmin(username, password, twoFACode);
        });
    }
});

function authenticateAdmin(username, password, twoFACode) {
    // In a real application, this would be an AJAX call to your backend
    console.log('Attempting to authenticate:', { username, password, twoFACode });
    
    // Show loading state
    const loginBtn = document.querySelector('.admin-login-btn');
    const originalBtnText = loginBtn.innerHTML;
    loginBtn.innerHTML = '<i class="ri-loader-4-line"></i> Authenticating...';
    loginBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // This is just for demonstration - in a real app, you'd check against your database
        if (password.length >= 8 && twoFACode === '123456') {
            // Successful login - redirect to dashboard
            window.location.href = 'admin-dashboard.html';
        } else {
            // Failed login
            alert('Invalid credentials. Please try again.');
            loginBtn.innerHTML = originalBtnText;
            loginBtn.disabled = false;
        }
    }, 1500);
}

// Modal functionality for security verification
const securityModal = document.getElementById('security-modal');
const verificationBtns = document.querySelectorAll('.verification-btn');
const codeInputs = document.querySelectorAll('.code-input');

if (verificationBtns.length) {
    verificationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            verificationBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

if (codeInputs.length) {
    codeInputs.forEach((input, index) => {
        // Handle input
        input.addEventListener('input', function() {
            if (this.value.length === 1) {
                if (index < codeInputs.length - 1) {
                    codeInputs[index + 1].focus();
                }
            }
        });
        
        // Handle backspace
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0) {
                if (index > 0) {
                    codeInputs[index - 1].focus();
                }
            }
        });
    });
}