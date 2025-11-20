// API Configuration
const SUPABASE_URL = 'https://ewuyalhslafkrlmrpyam.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3dXlhbGhzbGFma3JsbXJweWFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE2MzQ0NDUsImV4cCI6MjA2NzIxMDQ0NX0.J-DRGJ6RHVY6FnN-UXx1UJk1exEPO9bEi3yog-SgSwg';

// Initialize Supabase client
const supabase =window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Global variable for verification attempts
let verificationAttempts = 0;
const MAX_VERIFICATION_ATTEMPTS = 5;

// Toggle between login and signup
document.addEventListener('DOMContentLoaded', function() {
    // Initialize phone inputs
    const loginPhoneInput = document.getElementById('login-phone');
    const signupPhoneInput = document.getElementById('signup-phone');
    
    if (loginPhoneInput) {
        const loginPhoneIti = window.intlTelInput(loginPhoneInput, {
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js",
            preferredCountries: ['ke', 'ug', 'tz', 'rw', 'ss'],
            separateDialCode: true,
            initialCountry: 'ke',
            hiddenInput: "full_phone",
        });
    }
    
    if (signupPhoneInput) {
        const signupPhoneIti = window.intlTelInput(signupPhoneInput, {
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js",
            preferredCountries: ['ke', 'ug', 'tz', 'rw', 'ss'],
            separateDialCode: true,
            initialCountry: 'ke',
            hiddenInput: "full_phone",
        });
    }
    // Sign Up Function
// Sign Up Function
    async function handleSignUp(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('signup-firstname').value;
        const lastName = document.getElementById('signup-lastname').value;
        const email = document.getElementById('signup-email').value;
        const phoneInput = document.getElementById('signup-phone');
        const phone = phoneInput.value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm').value;
        const dob = document.getElementById('signup-dob').value;
        const gender = document.getElementById('signup-gender').value;
        
        // Validate password match
        if (password !== confirmPassword) {
            document.getElementById('password-match-error').style.display = 'block';
            return;
        } else {
            document.getElementById('password-match-error').style.display = 'none';
        }
        
        // Validate age (18+)
        const birthDate = new Date(dob);
        const ageDiffMs = Date.now() - birthDate.getTime();
        const ageDate = new Date(ageDiffMs);
        const age = Math.abs(ageDate.getUTCFullYear() - 1970);
        
        if (age < 18) {
            alert('You must be at least 18 years old to sign up');
            return;
        }
        
        // Validate phone number
        const phoneIti = window.intlTelInputGlobals.getInstance(phoneInput);
        if (!phoneIti.isValidNumber()) {
            alert('Please enter a valid phone number for your country');
            return;
        }
        
        try {
            // Sign up with Supabase Auth
            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        first_name: firstName,
                        last_name: lastName,
                        phone: phone
                    }
                }
            });
            
            if (error) throw error;
            
            // Insert into public.users table
            const { error: profileError } = await supabase
                .from('users')
                .insert([{
                    user_id: data.user.id,
                    email: email,
                    first_name: firstName,
                    last_name: lastName,
                    phone: phone,
                    gender: gender,
                    username: `${firstName.toLowerCase()}${lastName.toLowerCase()}${Math.floor(Math.random() * 1000)}`,
                    verification_preference: 'email'
                }]);
                
            if (profileError) throw profileError;
            
            // Temporarily disabled verification for testing
            // await generateVerificationCode(data.user.id, 'email');
            // showVerificationModal('email');
            
            // For now, redirect directly after signup
            window.location.href = 'index.html';
            
        } catch (error) {
            console.error('Signup error:', error);
            alert('Signup failed: ' + error.message);
        }
    }

// Login Function
async function handleLogin(e) {
    e.preventDefault();
    
    const identifier = document.getElementById('login-identifier-type').value === 'email' 
        ? document.getElementById('login-email').value 
        : document.getElementById('login-phone').value;
    const password = document.getElementById('login-password').value;
    
    try {
        // Determine if we're using email or phone login
        const isEmail = document.getElementById('login-identifier-type').value === 'email';
        
        let authResponse;
        if (isEmail) {
            // Email/password login
            authResponse = await supabase.auth.signInWithPassword({
                email: identifier,
                password: password
            });
        } else {
            // Phone login would require a different approach
            // For now, we'll just show an error
            throw new Error('Phone login not yet implemented');
        }
        
        const { data, error } = authResponse;
        
        if (error) throw error;
        
        // Check if user needs verification
        if (!data.user.email_confirmed_at) {
            // Generate and send verification code
            const verificationCode = await generateVerificationCode(
                data.user.id, 
                document.getElementById('login-identifier-type').value
            );
            
            // Show verification modal
            showVerificationModal(document.getElementById('login-identifier-type').value);
        } else {
            // Redirect to dashboard
            window.location.href = 'index.html';
        }
        
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed: ' + error.message);
    }
}

// Function to check if user exists
async function checkUserExists(identifier) {
    try {
        // Determine if identifier is email or phone
        const isEmail = identifier.includes('@');
        
        let query;
        if (isEmail) {
            query = supabase.from('users').select('id').eq('email', identifier);
        } else {
            query = supabase.from('users').select('id').eq('phone', identifier);
        }
        
        const { data, error } = await query;
        
        if (error) throw error;
        
        return data && data.length > 0;
    } catch (error) {
        console.error('Error checking user existence:', error);
        return false;
    }
}


    // Toggle between email and phone input
    const identifierType = document.getElementById('login-identifier-type');
    const emailGroup = document.getElementById('email-group');
    const phoneGroup = document.getElementById('phone-group');
    
    if (identifierType) {
        identifierType.addEventListener('change', function() {
            if (this.value === 'email') {
                emailGroup.style.display = 'block';
                phoneGroup.style.display = 'none';
            } 
            else {
                emailGroup.style.display = 'none';
                phoneGroup.style.display = 'block';
            }
        });
    }
    
    // Toggle between login and signup sections
    const authSwitches = document.querySelectorAll('.auth-switch');
    
    authSwitches.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
            document.querySelector('.auth-section.active').classList.remove('active');
            document.querySelector(target).classList.add('active');
            
            // Update URL hash
            window.location.hash = target;
        });
    });
    
    // Check URL hash on load
    if (window.location.hash === '#signup') {
        document.querySelector('#login').classList.remove('active');
        document.querySelector('#signup').classList.add('active');
    } else {
        document.querySelector('#login').classList.add('active');
        document.querySelector('#signup').classList.remove('active');
    }
    
    // Form submissions
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const selectedMethod = identifierType.value;
            showVerificationModal(selectedMethod);// for email
        });
    } 
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showVerificationModal('phone'); // Typically verify phone first for signup
        });
    }

    // Check password match on confirm password field
    const confirmPasswordField = document.getElementById('signup-confirm');
    if (confirmPasswordField) {
        confirmPasswordField.addEventListener('input', function() {
            const password = document.getElementById('signup-password').value;
            const confirmPassword = this.value;
            
            if (password !== confirmPassword && confirmPassword.length > 0) {
                document.getElementById('password-match-error').style.display = 'block';
            } else {
                document.getElementById('password-match-error').style.display = 'none';
            }
        });
    }
    // Password toggle functionality
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('signup-password');
    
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

    // Check age on date of birth field
    const dobField = document.getElementById('signup-dob');
    if (dobField) {
        // Set max date to 18 years ago
        const today = new Date();
        const minDate = new Date();
        minDate.setFullYear(today.getFullYear() - 120); // 120 years max age
        const maxDate = new Date();
        maxDate.setFullYear(today.getFullYear() - 18);
        
        dobField.setAttribute('max', maxDate.toISOString().split('T')[0]);
        dobField.setAttribute('min', minDate.toISOString().split('T')[0]);
    }

    // Generate Verification Code
async function generateVerificationCode(userId, method) {
    try {
        // Generate a code (using the database function)
        const { data, error } = await supabase
            .rpc('generate_verification_code')
            .single();
            
        if (error) throw error;
        
        // Store the code in the database
        const { error: insertError } = await supabase
            .from('verification_codes')
            .insert([{
                user_id: userId,
                code: data,
                code_type: method,
                expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString() // 15 minutes expiration
            }]);
            
        if (insertError) throw insertError;
        
        // In a real app, you would send the code via email/SMS here
        console.log('Verification code:', data);
        alert(`Verification code (demo): ${data}\nIn production, this would be sent to your ${method}`);
        
        return data;
        
    } catch (error) {
        console.error('Verification code error:', error);
        throw error;
    }
}

// Verify Code
function verifyCode() {
    const codeInputs = document.querySelectorAll('.code-input');
    let code = '';
    
    codeInputs.forEach(input => {
        code += input.value;
    });
    
    // Here you would typically validate the code with your backend
    // For demo purposes, we'll assume it's valid after 7 digits
    if (code.length === 7) {
        // Close verification modal
        document.getElementById('verification-modal').style.display = 'none';
        
        // If this was signup, show profile setup
        if (window.location.hash === '#signup') {
            document.getElementById('profile-modal').style.display = 'flex';
        } else {
            // For login, redirect to dashboard
            window.location.href = 'index.html';
        }
    } else {
        alert('Please enter a complete 7-digit code');
    }
}

// Verify Code with attempt limits
    async function verifyCode() {
        const codeInputs = document.querySelectorAll('.code-input');
        let code = '';
        
        codeInputs.forEach(input => {
            code += input.value;
        });
        
        if (code.length !== 7) {
            alert('Please enter a complete 7-digit code');
            return;
        }
        
        try {
            // Get current user
            const { data: { user } } = await supabase.auth.getUser();
            
            if (!user) {
                throw new Error('User not authenticated');
            }
            
            // Verify the code
            const { data, error } = await supabase
                .from('verification_codes')
                .select('*')
                .eq('user_id', user.id)
                .eq('code', code)
                .gte('expires_at', new Date().toISOString())
                .eq('used', false)
                .single();
                
            if (error || !data) {
                verificationAttempts++;
                
                if (verificationAttempts >= MAX_VERIFICATION_ATTEMPTS) {
                    throw new Error('Maximum verification attempts reached. Please try again later.');
                }
                
                // Clear input fields
                codeInputs.forEach(input => input.value = '');
                if (codeInputs[0]) codeInputs[0].focus();
                
                throw new Error(`Invalid code. You have ${MAX_VERIFICATION_ATTEMPTS - verificationAttempts} attempts remaining.`);
            }
            
            // Mark code as used
            await supabase
                .from('verification_codes')
                .update({ used: true })
                .eq('code_id', data.code_id);
            
            // Update user as verified
            if (data.code_type === 'email') {
                await supabase.auth.updateUser({
                    data: { email_confirmed_at: new Date().toISOString() }
                });
            }
            
            // Reset attempts counter
            verificationAttempts = 0;
            
            // Close verification modal
            document.getElementById('verification-modal').style.display = 'none';
            
            // If this was signup, show profile setup
            if (window.location.hash === '#signup') {
                document.getElementById('profile-modal').style.display = 'flex';
            } else {
                // For login, redirect to dashboard
                window.location.href = 'index.html';
            }
            
        } catch (error) {
            console.error('Verification error:', error);
            alert('Verification failed: ' + error.message);
        }
    }
    // Verification code input handling
    const codeInputs = document.querySelectorAll('.code-input');
    if (codeInputs) {
        codeInputs.forEach((input, index) => {
            input.addEventListener('input', function() {
                if (this.value.length === 1) {
                    if (index < codeInputs.length - 1) {
                        codeInputs[index + 1].focus();
                    } else {
                        this.blur();
                        // Auto-submit if last digit entered
                        verifyCode();
                    }
                }
            });
            
            input.addEventListener('keydown', function(e) {
                if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                    codeInputs[index - 1].focus();
                }
            });
        });
    }
    
// Resend code functionality
    const resendBtn = document.getElementById('resend-code');
    if (resendBtn) {
        resendBtn.addEventListener('click', async function() {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) throw new Error('Worng Credentials');
                
                const method = document.getElementById('verification-method').textContent.includes('email') 
                    ? 'email' 
                    : 'phone';
                
                await generateVerificationCode(user.id, method);
                startCountdown();
            } catch (error) {
                console.error('Resend error:', error);
                alert('Failed to resend code: ' + error.message);
            }
        });
    }

    
    // Profile form submission
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Process profile completion
            window.location.href = 'index.html'; // Redirect to home after completion
        });
    }
});

// Complete Profile Setup
async function completeProfile(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const avatar = document.querySelector('input[name="avatar"]:checked')?.value || '1';
    
    try {
        // Get current user
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
            throw new Error('Wrong Credtentials');

            
        }       
         
        else{
        
        // Update profile
        const { error } = await supabase
            .from('profiles')
            .insert([{
                id: user.id,
                username: username,
                avatar_url: `img/vector/Vector ${avatar}.png`,
                full_name: `${user.user_metadata?.first_name || ''} ${user.user_metadata?.last_name || ''}`.trim()
            }]);
            
        if (error) throw error;
        
        // Close modal and redirect
        document.getElementById('profile-modal').style.display = 'none';
        window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Profile completion error:', error);
        alert('Profile setup failed: ' + error.message);
    }
}

// Show verification modal
function showVerificationModal(method) {
    const modal = document.getElementById('verification-modal');
    const methodDisplay = method === 'email' ? 'email address' : 'phone number';
    
    document.getElementById('verification-method').textContent = methodDisplay;
    modal.style.display = 'flex';
    startCountdown();
    
    // Focus first code input
    document.querySelector('.code-input').focus();
    if (codeInputs[0]) {
        codeInputs[0].focus();
        codeInputs.forEach(input => input.value = ''); // Clear any previous input
    }
}

// Start 30-second countdown
function startCountdown() {
    let seconds = 30;
    const countdownElement = document.getElementById('countdown');
    const resendBtn = document.getElementById('resend-code');
    
    resendBtn.disabled = true;
    
    const timer = setInterval(() => {
        seconds--;
        countdownElement.textContent = seconds;
        
        if (seconds <= 0) {
            clearInterval(timer);
            resendBtn.disabled = false;
        }
    }, 1000);
}

// Verify the entered code

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const verificationModal = document.getElementById('verification-modal');
    const profileModal = document.getElementById('profile-modal');
    
    if (verificationModal && e.target === verificationModal) {
        verificationModal.style.display = 'none';
    }
    
    if (profileModal && e.target === profileModal) {
        profileModal.style.display = 'none';
    }
});

// Close modal with close button
const closeButtons = document.querySelectorAll('.modal-close');
closeButtons.forEach(button => {
    button.addEventListener('click', function() {
        this.closest('.modal').style.display = 'none';
    });
});

// Check auth state on page load
async function checkAuthState() {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
        // User is logged in, redirect to dashboard
        window.location.href = 'index.html';
    }
}

// Initialize auth state check
checkAuthState()