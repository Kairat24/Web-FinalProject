// Enhanced Authentication Integration
// Add this to your existing JS files or create as new file: js/auth.js

// Register User Function
function registerUser(formData) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === formData.email)) {
        showToast('Email already registered! Please login instead.', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return false;
    }
    
    // Create user object
    const user = {
        id: Date.now(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone || '',
        password: formData.password,
        registeredDate: new Date().toISOString()
    };
    
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login after registration
    const currentUser = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        registeredDate: user.registeredDate
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('isLoggedIn', 'true');
    
    showToast(`Welcome to K&K, ${user.firstName}!`, 'success');
    return true;
}

// Login User Function
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        const currentUser = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            registeredDate: user.registeredDate
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('isLoggedIn', 'true');
        
        showToast(`Welcome back, ${user.firstName}!`, 'success');
        return true;
    }
    
    showToast('Invalid email or password!', 'error');
    return false;
}

// Logout User
function logoutUser() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        localStorage.setItem('isLoggedIn', 'false');
        showToast('Logged out successfully!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Get Current User
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

// Check if logged in
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true' && getCurrentUser() !== null;
}

// Update navbar based on auth status
function updateNavbarAuth() {
    const user = getCurrentUser();
    const navItems = document.querySelector('.navbar-nav');
    
    if (!navItems) return;
    
    // Remove existing auth items
    const existingAuthItems = navItems.querySelectorAll('.auth-nav-item');
    existingAuthItems.forEach(item => item.remove());
    
    if (isLoggedIn() && user) {
        // User is logged in - show profile and logout
        const profileItem = document.createElement('li');
        profileItem.className = 'nav-item auth-nav-item';
        profileItem.innerHTML = `
            <a class="nav-link fs-6 px-3 py-2" href="profile.html">
                <i class="bi bi-person-circle"></i> ${user.firstName}
            </a>
        `;
        navItems.appendChild(profileItem);
        
        // Hide registration link if exists
        const regLink = navItems.querySelector('a[href="Registration.html"]');
        if (regLink) {
            regLink.closest('.nav-item').style.display = 'none';
        }
    } else {
        // User is not logged in - show login/signup
        const loginItem = document.createElement('li');
        loginItem.className = 'nav-item auth-nav-item';
        loginItem.innerHTML = `
            <a class="nav-link fs-6 px-3 py-2" href="login.html">
                <i class="bi bi-box-arrow-in-right"></i> Login
            </a>
        `;
        navItems.appendChild(loginItem);
    }
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavbarAuth();
    
    // Check if on protected page
    const protectedPages = ['profile.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !isLoggedIn()) {
        showToast('Please login to access this page', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }
});

// UPDATE REGISTRATION FORM HANDLER
// Add this to Registration.html or update existing form handler
$(document).ready(function() {
    // If on registration page
    if (window.location.pathname.includes('Registration.html')) {
        $('#subscribeForm').off('submit').on('submit', function(e) {
            e.preventDefault();
            
            // Validate form first (use existing validation)
            const firstNameValid = validateFirstName($('#firstName'));
            const lastNameValid = validateLastName($('#lastName'));
            const phoneValid = validatePhone($('#phone'));
            const emailValid = validateEmail($('#email'));
            const passwordValid = validatePassword($('#password'));
            const confirmValid = validateConfirmPassword($('#confirmPassword'));
            
            const termsChecked = $('#agreeTerms').is(':checked');
            if (!termsChecked) {
                showToast('Please agree to the Terms and Conditions', 'warning');
                return false;
            }
            
            if (firstNameValid && lastNameValid && phoneValid && emailValid && passwordValid && confirmValid) {
                const $btn = $('#submitBtn');
                const originalText = $btn.html();
                
                $btn.html('<span class="spinner-border spinner-border-sm"></span> Creating account...').prop('disabled', true);
                
                setTimeout(() => {
                    const formData = {
                        firstName: $('#firstName').val().trim(),
                        lastName: $('#lastName').val().trim(),
                        email: $('#email').val().trim(),
                        phone: $('#phone').val().trim(),
                        password: $('#password').val()
                    };
                    
                    if (registerUser(formData)) {
                        // Close registration popup
                        $('#registrationPopup').removeClass('active');
                        $('body').css('overflow', '');
                        
                        // Show success popup
                        $('#successPopup').addClass('active');
                        
                        // Reset form
                        $('#subscribeForm')[0].reset();
                        $('.form-control').removeClass('is-invalid is-valid');
                        $('.error-message').text('');
                        
                        // Redirect to profile after success popup
                        setTimeout(() => {
                            window.location.href = 'profile.html';
                        }, 3000);
                    }
                    
                    $btn.html(originalText).prop('disabled', false);
                }, 1500);
            }
        });
    }
});

// Add logout button to profile page
if (window.location.pathname.includes('profile.html')) {
    // Logout functionality is already in profile.html
    console.log('Profile page loaded');
}

// Optional: Add demo user for testing
function createDemoUser() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (!users.find(u => u.email === 'demo@clothesshop.com')) {
        const demoUser = {
            id: 1000,
            firstName: 'Demo',
            lastName: 'User',
            email: 'demo@clothesshop.com',
            phone: '+1 (555) 123-4567',
            password: 'demo123',
            registeredDate: new Date().toISOString()
        };
        
        users.push(demoUser);
        localStorage.setItem('users', JSON.stringify(users));
        console.log('Demo user created: demo@clothesshop.com / demo123');
    }
}

// Create demo user on first load
createDemoUser();

console.log('Authentication system initialized');