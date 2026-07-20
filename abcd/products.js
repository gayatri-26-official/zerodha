$(document).ready(function() {
    // Reveal rows elegantly on view scroll entry points 
    $(window).on('scroll load', function() {
        $('.product-row, .partner-card').each(function() {
            let bottomOfObject = $(this).offset().top + 80;
            let bottomOfWindow = $(window).scrollTop() + $(window).height();
            
            if (bottomOfWindow > bottomOfObject) {
                $(this).animate({'opacity': '1'}, 600);
            }
        });
    });
});