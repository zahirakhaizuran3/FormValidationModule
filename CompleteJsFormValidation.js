
const form = document.getElementById('registrationForm');
const feedback = document.getElementById('feedback');
form.addEventListener('submit', function (event) {
event.preventDefault();
validateForm();
});

function showError(message) {
feedback.innerText = message;
feedback.style.color = 'red';
}

function showSuccess(message) {
feedback.innerText = message;
feedback.style.color = 'green';
}

function validateForm() {
        const fullName = document.getElementById('fullName').value.trim();
        const schoolName = document.getElementById('schoolName').value.trim();
        const address = document.getElementById('address').value.trim();
        const parentName = document.getElementById('parentName').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const schedule = document.getElementById('schedule').value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const schoolLevel =
        document.querySelector('input[name="schoolLevel"]:checked');
        const programs = document.querySelectorAll('.program:checked');

    if (fullName === '') {
        showError('Full name is required.');
        return;
    }
    
    if (!gender) {
        showError('Please select a gender.');
        return;
    }

    if (!schoolLevel) {
        showError('Please select a school level.');
        return;
    }

    if (schoolName === '') {
        showError('School name is required.');
        return;
    }

    if (address.length < 10) {
        showError('Address must be at least 10 characters.');
        return;
    }

    if (parentName === '') {
        showError("Parent's name is required.");
        return;
    }

    if (phoneNumber === '') {
        showError('Phone number is required.');
        return;
    }

    if (schedule === '') {
        showError('Please select a tutoring schedule.');
        return;
    }

    if (programs.length === 0) {
        showError('Please select at least one tutoring program.');
        return;
    }

    showSuccess('Registration completed successfully!');
}