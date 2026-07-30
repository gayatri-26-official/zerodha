$(document).ready(function() {
    // Accordion Category Panel Toggle Event Listener
    $('.help-accordion-card .card-header').on('click', function() {
        // Target localized adjacent items relative to specific card components context layout
        let currentBody = $(this).next('.collapse-content');
        let currentChevron = $(this).find('.chevron-icon');

        // Dynamic fluid toggle execution line 
        currentBody.toggleClass('d-none');

        // Rotate arrow navigation vector icon alignments according to context state configurations
        if (currentBody.hasClass('d-none')) {
            currentChevron.removeClass('fa-chevron-up').addClass('fa-chevron-down');
        } else {
            currentChevron.removeClass('fa-chevron-down').addClass('fa-chevron-up');
        }
    });
});
$(document).ready(function() {
    // 1. Toggle panel drawer display state on click
    $('#hamburger-menu-toggle').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation(); // Avoid triggering document click close action immediately
        $('.dropdown-drawer-panel').toggleClass('d-none');
    });

    // 2. Prevent clicks inside the panel itself from closing it
    $('.dropdown-drawer-panel').on('click', function(e) {
        e.stopPropagation();
    });

    // 3. Close drawer automatically if user clicks anywhere outside the navigation framework
    $(document).on('click', function() {
        $('.dropdown-drawer-panel').addClass('d-none');
    });
});

$(document).ready(function () {
    // Handle "My Tickets" Click
    $('.login-ticket-btn').on('click', function (e) {
        // e.preventDefault(); // Uncomment if you want to stay on page
        
        $(this).html('<i class="fa-solid fa-spinner fa-spin me-2"></i> Opening Tickets...');
        console.log('Ticket action triggered');
    });

    // Handle Search Bar Enter Key
    $('.search-input-wrapper input').on('keyup', function (e) {
        if (e.key === 'Enter') {
            let searchQuery = $(this).val().trim();
            if (searchQuery !== '') {
                alert('Searching for: ' + searchQuery);
                // Perform AJAX or redirect here
            }
        }
    });
});