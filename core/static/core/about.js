(function () {
    var carousel = document.querySelector('[data-carousel]');
    if (!carousel) { return; }

    var index = 0;
    var title = carousel.querySelector('[data-slide-title]');
    var desc = carousel.querySelector('[data-slide-desc]');
    var prev = carousel.querySelector('[data-prev]');
    var next = carousel.querySelector('[data-next]');

    function t(key) { return window.portfolioI18n.t(key); }

    function show(i) {
        index = Math.max(0, Math.min(2, i));
        title.setAttribute('data-i18n', 'about.skill' + (index + 1) + '.title');
        desc.setAttribute('data-i18n', 'about.skill' + (index + 1) + '.desc');
        title.textContent = t('about.skill' + (index + 1) + '.title');
        desc.textContent = t('about.skill' + (index + 1) + '.desc');
        prev.disabled = index === 0;
        next.disabled = index === 2;
    }

    prev.addEventListener('click', function () { show(index - 1); });
    next.addEventListener('click', function () { show(index + 1); });
    document.addEventListener('languagechange', function () { show(index); });
    show(0);
})();
