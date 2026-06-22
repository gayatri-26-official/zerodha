// =========================
// DOCUMENT READY
// =========================

$(document).ready(function () {

    // =========================
    // NAVBAR SCROLL EFFECT
    // =========================

    $(window).scroll(function () {

        if ($(window).scrollTop() > 50) {

            $(".navbar").css({
                "box-shadow": "0 2px 10px rgba(0,0,0,0.08)"
            });

        } else {

            $(".navbar").css({
                "box-shadow": "none"
            });

        }

    });

    // =========================
    // BUTTON HOVER EFFECT
    // =========================

    $("button").hover(

        function () {

            $(this).css({
                "transform": "translateY(-2px)"
            });

        },

        function () {

            $(this).css({
                "transform": "translateY(0)"
            });

        }

    );

    // =========================
    // IMAGE HOVER EFFECT
    // =========================

    $("img").hover(

        function () {

            $(this).css({
                "transform": "scale(1.02)"
            });

        },

        function () {

            $(this).css({
                "transform": "scale(1)"
            });

        }

    );

    // =========================
    // NAV LINK ACTIVE CLASS
    // =========================

    let currentPage = window.location.pathname.split("/").pop();

    $(".nav-link").each(function () {

        let linkPage = $(this).attr("href");

        if (linkPage === currentPage) {

            $(this).css({
                "color": "#387ed1",
                "font-weight": "600"
            });

        }

    });

});

// =========================
// BACK TO TOP FUNCTION
// =========================

function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}