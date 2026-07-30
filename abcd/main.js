$(document).ready(function() {
    // 1. Smooth scroll effect for internal links (if added)
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 90
            }, 500);
        }
    });

    // 2. Simple Dynamic Interaction: Add shadow to navbar on scroll
    $(window).scroll(function() {
        if ($(window).scrollTop() > 20) {
            $('.navbar').addClass('shadow-sm');
        } else {
            $('.navbar').removeClass('shadow-sm');
        }
    });
});