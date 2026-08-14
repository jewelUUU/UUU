/*==============================================================================
  Udvash Academic & Admission Care — Homepage replica scripts
==============================================================================*/

(function ($) {
    'use strict';

    var SHOW_STEP = 9; // how many program cards are revealed at once

    /* --------------------------------------------------------------
       Back to top button
    --------------------------------------------------------------*/
    var backToTop = $('.back-to-top');
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 100) {
            backToTop.addClass('active');
        } else {
            backToTop.removeClass('active');
        }
    });
    backToTop.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 400);
    });

    /* --------------------------------------------------------------
       Mobile navigation menu (hamburger)
    --------------------------------------------------------------*/
    var wrapper = $('#wrapper');
    var icon = $('#iconId');

    function openMobileNav() {
        $('#navbar').addClass('navbar-mobile');
        $('#headerNavUl').addClass('active');
        icon.addClass('close');
    }

    function closeMobileNav() {
        $('#navbar').removeClass('navbar-mobile');
        $('#headerNavUl').removeClass('active');
        icon.removeClass('close');
    }

    wrapper.on('click', function () {
        if (icon.hasClass('close')) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    });

    /* Close mobile nav when a link inside is clicked */
    $('#headerNavUl a').on('click', function () {
        if ($('#navbar').hasClass('navbar-mobile')) {
            closeMobileNav();
        }
    });

    /* --------------------------------------------------------------
       Hero carousel — responsive container tweak
    --------------------------------------------------------------*/
    if (window.matchMedia('(max-width: 1140px)').matches) {
        $('.hero-fluid').removeClass('container-fluid').addClass('container');
    }

    /* --------------------------------------------------------------
       Program list — filtering
    --------------------------------------------------------------*/
    var $programList = $('#programList');
    var $courses = $('.course', $programList);
    var $loadMoreWrap = $('.load-more');
    var $loadMoreBtn = $('.btn-more', $loadMoreWrap);
    var $notFound = $('.not-found-message');

    function matches(course) {
        var classType = $('#ClassType').val();
        var programType = $('#ProgramType').val();
        var paymentType = $('#PaymentType').val();

        var classMatch = classType === '0' || course.attr('data-class').split(',').indexOf(classType) !== -1;
        var programMatch = programType === '0' || course.attr('data-program').split(',').indexOf(programType) !== -1;
        var paymentMatch = paymentType === '0' || course.attr('data-payment') === paymentType;

        return classMatch && programMatch && paymentMatch;
    }

    function refreshPrograms() {
        var visible = [];

        $courses.each(function () {
            var $this = $(this);
            if (matches($this)) {
                visible.push($this);
                $this.removeClass('d-none').hide();
            } else {
                $this.hide();
            }
        });

        showCount = Math.min(SHOW_STEP, visible.length);
        for (var i = 0; i < showCount; i++) {
            visible[i].css('display', 'flex');
        }

        if (visible.length === 0) {
            $notFound.removeClass('d-none');
            $loadMoreWrap.hide();
        } else {
            $notFound.addClass('d-none');
            if (visible.length <= showCount) {
                $loadMoreWrap.hide();
            } else {
                $loadMoreWrap.show();
            }
        }
    }

    var showCount = 0;

    $('#ClassType, #ProgramType, #PaymentType').on('change', refreshPrograms);

    $loadMoreBtn.on('click', function () {
        var visible = $courses.filter(function () {
            return $(this).css('display') !== 'none' && matches($(this));
        });
        var hidden = $courses.filter(function () {
            return $(this).css('display') === 'none' && matches($(this));
        });

        var next = hidden.slice(0, SHOW_STEP);
        next.css('display', 'flex');

        if (hidden.length <= SHOW_STEP) {
            $loadMoreWrap.hide();
        }
    });

    /* Initial render */
    refreshPrograms();
})(jQuery);
