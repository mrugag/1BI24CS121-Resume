/* ==========================================================================
   Marnungsang — Personal Resume & Bio-data Scripts (jQuery)
   ========================================================================== */

$(document).ready(function () {
  'use strict';

  /* 1. Mobile Navigation Toggle */
  var $navToggle = $('#nav-toggle');
  var $navMenu = $('#nav-menu');

  $navToggle.on('click', function () {
    var isOpen = $navMenu.hasClass('is-open');
    $navMenu.stop(true, true).slideToggle(200).toggleClass('is-open', !isOpen);
    $navToggle.toggleClass('is-open', !isOpen).attr('aria-expanded', String(!isOpen));
  });

  // Close mobile menu when a link is clicked
  $navMenu.find('.nav-link').on('click', function () {
    if ($(window).width() <= 768 && $navMenu.hasClass('is-open')) {
      $navMenu.slideUp(180).removeClass('is-open');
      $navToggle.removeClass('is-open').attr('aria-expanded', 'false');
    }
  });

  // Reset inline display style on window resize above mobile breakpoint
  $(window).on('resize', function () {
    if ($(window).width() > 768) {
      $navMenu.removeAttr('style').removeClass('is-open');
      $navToggle.removeClass('is-open').attr('aria-expanded', 'false');
    }
  });

  // Close mobile menu on Escape key
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $navMenu.hasClass('is-open')) {
      $navMenu.slideUp(180).removeClass('is-open');
      $navToggle.removeClass('is-open').attr('aria-expanded', 'false');
      $navToggle.trigger('focus');
    }
  });

  /* 2. Subtle Scroll Reveal */
  var $revealEls = $('.reveal');

  if ($revealEls.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              $(entry.target).addClass('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );

      $revealEls.each(function () {
        observer.observe(this);
      });
    } else {
      $revealEls.addClass('is-revealed');
    }
  }

  /* 3. Resume Page: Skill Category Filter */
  var $filterBtns = $('.filter-btn');
  var $skillCards = $('.skill-card');

  if ($filterBtns.length && $skillCards.length) {
    $filterBtns.on('click', function () {
      var $btn = $(this);
      var category = $btn.data('filter');

      $filterBtns.removeClass('is-active').attr('aria-pressed', 'false');
      $btn.addClass('is-active').attr('aria-pressed', 'true');

      if (category === 'all') {
        $skillCards.stop(true, true).fadeIn(220);
      } else {
        $skillCards.each(function () {
          var $card = $(this);
          if ($card.data('category') === category) {
            $card.stop(true, true).fadeIn(220);
          } else {
            $card.stop(true, true).hide();
          }
        });
      }
    });
  }

  /* 4. Contact Page: Copy to Clipboard */
  var $copyBtns = $('.copy-btn');
  var $feedback = $('#copy-feedback');
  var feedbackTimer = null;

  function showCopyFeedback(message) {
    if (!$feedback.length) return;
    $feedback.text(message).addClass('is-visible');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(function () {
      $feedback.removeClass('is-visible');
    }, 2400);
  }

  if ($copyBtns.length) {
    $copyBtns.on('click', function () {
      var textToCopy = $(this).data('copy');
      var label = $(this).data('label') || 'Value';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(textToCopy)
          .then(function () {
            showCopyFeedback(label + ' copied to clipboard');
          })
          .catch(function () {
            showCopyFeedback('Could not copy automatically');
          });
      } else {
        // Fallback for older browsers
        var $temp = $('<textarea>');
        $('body').append($temp);
        $temp.val(textToCopy).select();
        try {
          document.execCommand('copy');
          showCopyFeedback(label + ' copied to clipboard');
        } catch (err) {
          showCopyFeedback('Could not copy automatically');
        }
        $temp.remove();
      }
    });
  }
});
