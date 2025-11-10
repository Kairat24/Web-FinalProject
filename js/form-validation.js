$(document).ready(function() {
    initializeFormValidation();
});

function initializeFormValidation() {
    const $form = $('#subscribeForm');
    const $popup = $('#popup');
    const $closePopup = $('#closePopup');

    if (!$form.length) return;
    
    $('#firstName').on('blur', function() {
        validateFirstName($(this));
    });

    $('#lastName').on('blur', function() {
        validateLastName($(this));
    });

    $('#phone').on('blur', function() {
        validatePhone($(this));
    });    

    $('#email').on('blur', function() {
        validateEmail($(this));
    });
    
    $('#password').on('blur', function() {
        validatePassword($(this));
    });

    $('#confirmPassword').on('blur', function() {
        validateConfirmPassword($(this));
    });

    $form.on('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            console.log('Form is valid, showing popup...');
            $popup.css('display', 'flex').hide().fadeIn(300);
            $form[0].reset();
            clearValidation();
        } else {
            console.log('Form validation failed');
        }
    });

    if ($closePopup.length) {
        $closePopup.on('click', function() {
            $popup.fadeOut(300);
        });
    }
}

function validateFirstName($input) {
    const firstName = $input.val().trim();
    const $error = $('#firstNameError');
    
    $error.text('');
    $input.removeClass('is-invalid is-valid');
    
    if (firstName === '') {
        $error.text('First name is required');
        $input.addClass('is-invalid');
        return false;
    } else if (firstName.length < 2) {
        $error.text('First name must be at least 2 characters');
        $input.addClass('is-invalid');
        return false;
    } else {
        $input.addClass('is-valid');
        return true;
    }
}

function validateLastName($input) {
    const lastName = $input.val().trim();
    const $error = $('#lastNameError');
    
    $error.text('');
    $input.removeClass('is-invalid is-valid');
    
    if (lastName === '') {
        $error.text('Last name is required');
        $input.addClass('is-invalid');
        return false;
    } else if (lastName.length < 2) {
        $error.text('Last name must be at least 2 characters');
        $input.addClass('is-invalid');
        return false;
    } else {
        $input.addClass('is-valid');
        return true;
    }
}

function validatePhone($input) {
    const phone = $input.val().trim();
    const $error = $('#phoneError');
    const phoneRegex = /^\+?[0-9\s\-\(\)]{7,20}$/;

    $error.text('');
    $input.removeClass('is-invalid is-valid');

    if (phone === '') {
        return true;
    } else if (!phoneRegex.test(phone)) {
        $error.text('Please enter a valid phone number');
        $input.addClass('is-invalid');
        return false;
    } else {
        $input.addClass('is-valid');
        return true;
    }
}

function validateEmail($input) {
    const email = $input.val().trim();
    const $error = $('#emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    $error.text('');
    $input.removeClass('is-invalid is-valid');
    
    if (email === '') {
        $error.text('Email is required');
        $input.addClass('is-invalid');
        return false;
    } else if (!emailRegex.test(email)) {
        $error.text('Please enter a valid email address');
        $input.addClass('is-invalid');
        return false;
    } else {
        $input.addClass('is-valid');
        return true;
    }
}

function validatePassword($input) {
    const password = $input.val();
    const $error = $('#passwordError');
    
    $error.text('');
    $input.removeClass('is-invalid is-valid');
    
    if (password === '') {
        $error.text('Password is required');
        $input.addClass('is-invalid');
        return false;
    } else if (password.length < 6) {
        $error.text('Password must be at least 6 characters');
        $input.addClass('is-invalid');
        return false;
    } else {
        $input.addClass('is-valid');
        return true;
    }
}

function validateConfirmPassword($input) {
    const confirmPassword = $input.val();
    const password = $('#password').val();
    const $error = $('#confirmPasswordError');
    
    $error.text('');
    $input.removeClass('is-invalid is-valid');
    
    if (confirmPassword === '') {
        $error.text('Please confirm your password');
        $input.addClass('is-invalid');
        return false;
    } else if (password !== confirmPassword) {
        $error.text('Passwords do not match');
        $input.addClass('is-invalid');
        return false;
    } else {
        $input.addClass('is-valid');
        return true;
    }
}

function validateForm() {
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
    
    return firstNameValid && lastNameValid && phoneValid && emailValid && passwordValid && confirmValid;
}

function clearValidation() {
    $('.form-control').removeClass('is-invalid is-valid');
    $('.error-message').text('');
}