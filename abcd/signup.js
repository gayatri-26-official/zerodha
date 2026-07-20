$(document).ready(function() {
    let generatedDummyOtp = "";

    // 1. Navbar Hamburger Toggle Drawer Action
    $('#hamburger-menu-toggle').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $('.dropdown-drawer-panel').toggleClass('d-none');
    });

    $(document).on('click', function() {
        $('.dropdown-drawer-panel').addClass('d-none');
    });

    // 2. Mobile Input Phase: Request Code
    $('#btn-get-otp').on('click', function(e) {
        e.preventDefault();
        let mobileNumberValue = $('#user-mobile-number').val().trim();

        if(mobileNumberValue.length !== 10 || isNaN(mobileNumberValue)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        generatedDummyOtp = Math.floor(100000 + Math.random() * 900000).toString();
        alert("SIMULATED SMS:\nYour Zerodha verification code is: " + generatedDummyOtp);

        $('#mobile-input-step').addClass('d-none');
        $('#otp-verification-step').removeClass('d-none');
        $('#sms-otp-field').val('').focus();
        $('#otp-hint-message').text("Code sent to +91 ******" + mobileNumberValue.substring(6) + " (Hint: " + generatedDummyOtp + ")");
    });

    // 3. OTP Code Input Phase: Verify and Route out to New Standalone Template Page
// 3. OTP Code Input Phase: Verify and Route out to KYC Page
    $('#btn-verify-otp').on('click', function(e) {
        e.preventDefault();
        let clientProvidedCode = $('#sms-otp-field').val().trim();

        if (clientProvidedCode === generatedDummyOtp) {
            // Success! Send the user to the KYC Verification state page
            window.location.href = "kyc.html";
        } else {
            alert("Invalid matching OTP configuration code pattern. Please recheck your entry code.");
        }
    });
    // 4. Backward Step Return Link Action Handler
    $('#btn-back-to-mobile').on('click', function(e) {
        e.preventDefault();
        $('#otp-verification-step').addClass('d-none');
        $('#mobile-input-step').removeClass('d-none');
        $('#user-mobile-number').focus();
    });
});