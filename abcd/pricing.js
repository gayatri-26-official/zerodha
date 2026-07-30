$(document).ready(function() {
    // Tab Controller Switch Event Logic listener
    $('.tab-link').on('click', function(e) {
        e.preventDefault();

        // 1. Shift highlighted indicator style positioning visually
        $('.tab-link').removeClass('active');
        $(this).addClass('active');

        // 2. Hide all existing data framework layouts safely
        $('#table-equity, #table-currency, #table-commodity').addClass('d-none');

        // 3. Resolve targeted identity mapping to load the right block asset structural table
        let targetId = $(this).data('target');
        $('#table-' + targetId).removeClass('d-none');
    });
});