$(document).ready(function() {

    $('#kyc-verification-form').on('submit', function(e) {
        e.preventDefault();

        let rawPanValue = $('#pan-number-field').val().trim().toUpperCase();
        let rawAadharValue = $('#aadhar-number-field').val().trim();
        let rawPasswordValue = $('#password-field').val().trim();

        // Regex Constraints
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        const aadharRegex = /^[0-9]{12}$/;

        let isFormValid = true;

        // Test PAN
        if (!panRegex.test(rawPanValue)) {
            $('#pan-number-field').addClass('is-invalid');
            isFormValid = false;
        }

        // Test Aadhaar
        if (!aadharRegex.test(rawAadharValue)) {
            $('#aadhar-number-field').addClass('is-invalid');
            isFormValid = false;
        }

        // Test Password Length
        if (rawPasswordValue.length < 6) {
            $('#password-field').addClass('is-invalid');
            isFormValid = false;
        }

        if (!isFormValid) return;

        // Duplicate Check via localStorage
        let mockUserDatabase = JSON.parse(localStorage.getItem('zerodha_mock_users')) || [];

        let isUserAlreadyRegistered = mockUserDatabase.some(function(user) {
            return user.pan === rawPanValue || user.aadhar === rawAadharValue;
        });

        if (isUserAlreadyRegistered) {
            // Instead of just an alert, push them to the login screen with a custom notification flag
            window.location.href = "login.html?error=already_exists";
            return;
        }

        // Generate Random User ID
        let cleanRandomUserId = "ZRD" + Math.floor(100000 + Math.random() * 900000);

        // Save account credentials securely together[cite: 3]
        mockUserDatabase.push({
            pan: rawPanValue,
            aadhar: rawAadharValue,
            password: rawPasswordValue, // Saved linked password mapping[cite: 3]
            id: cleanRandomUserId
        });
        localStorage.setItem('zerodha_mock_users', JSON.stringify(mockUserDatabase));
        sessionStorage.setItem('last_generated_userid', cleanRandomUserId);

        alert("Account created successfully! Your unique User ID is: " + cleanRandomUserId);
        window.location.href = "dashboard.html";
    });

    // Clear error tags on input
    $('#pan-number-field, #aadhar-number-field, #password-field').on('input', function() {
        $(this).removeClass('is-invalid');
    });
});