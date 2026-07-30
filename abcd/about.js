$(document).ready(function() {
    // Dropdown Bio Toggle Implementation
    $('.dropdown-bio-btn').on('click', function(e) {
        e.preventDefault();
        
        // Target the next bio sibling block relative to the button clicked
        let bioContainer = $(this).next('.bio-text');
        let currentIcon = $(this).find('i');

        // Toggle visibility with fluid sliding transition behavior
        bioContainer.toggleClass('d-none');
        
        // Flip directional indicator arrows dynamically based on panel display status
        if (bioContainer.hasClass('d-none')) {
            currentIcon.removeClass('fa-chevron-up').addClass('fa-chevron-down');
        } else {
            currentIcon.removeClass('fa-chevron-down').addClass('fa-chevron-up');
        }
    });
});