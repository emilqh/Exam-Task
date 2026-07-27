(function () {
    function goToSlide(carousel, slides, targetIndex) {
        var index = (targetIndex + slides.length) % slides.length;
        slides[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }

    function activateOnKey(handler) {
        return function (event) {
            if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
                event.preventDefault();
                handler();
            }
        };
    }

    document.querySelectorAll('.hero-carousel').forEach(function (carousel) {
        var slides = Array.prototype.slice.call(carousel.querySelectorAll('.hero-slide'));

        slides.forEach(function (slide, index) {
            var prevBtn = slide.querySelector('.left-icon');
            var nextBtn = slide.querySelector('.mid-icon[role="button"]');

            if (prevBtn) {
                var prevHandler = function () { goToSlide(carousel, slides, index - 1); };
                prevBtn.addEventListener('click', prevHandler);
                prevBtn.addEventListener('keydown', activateOnKey(prevHandler));
            }

            if (nextBtn) {
                var nextHandler = function () { goToSlide(carousel, slides, index + 1); };
                nextBtn.addEventListener('click', nextHandler);
                nextBtn.addEventListener('keydown', activateOnKey(nextHandler));
            }
        });
    });
})();
