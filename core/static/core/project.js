(function () {
    var grid = document.getElementById('project-grid');
    var detail = document.getElementById('project-detail');
    if (!grid || !detail) { return; }

    var images = [
        ['server-room.jpg', 'network-router.jpg', 'developer-desk.jpg'],
        ['network-router.jpg', 'server-room.jpg', 'developer-desk.jpg'],
        ['developer-desk.jpg', 'server-room.jpg', 'network-router.jpg']
    ];

    var current = 0;
    var slide = 0;
    var image = document.getElementById('detail-image');

    function t(key) { return window.portfolioI18n.t(key); }

    function showSlide(i) {
        var list = images[current];
        slide = (i + list.length) % list.length;
        image.src = '/static/core/images/' + list[slide];
    }

    function fill() {
        if (detail.hidden) { return; }
        var n = current + 1;
        document.getElementById('detail-title').textContent = t('project.c' + n + '.title');
        document.getElementById('detail-summary').textContent = t('project.c' + n + '.desc');
        document.getElementById('detail-overview').textContent = t('project.p' + n + '.overview');
        var list = document.getElementById('detail-highlights');
        list.innerHTML = '';
        [1, 2, 3].forEach(function (h) {
            var li = document.createElement('li');
            li.textContent = t('project.p' + n + '.h' + h);
            list.appendChild(li);
        });
    }

    function open(index) {
        current = index;
        fill();
        showSlide(0);
        grid.hidden = true;
        detail.hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function close() {
        detail.hidden = true;
        grid.hidden = false;
    }

    grid.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('click', function () { open(Number(card.dataset.project)); });
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') { open(Number(card.dataset.project)); }
        });
    });

    detail.querySelector('[data-close]').addEventListener('click', close);
    detail.querySelector('[data-detail-prev]').addEventListener('click', function () { showSlide(slide - 1); });
    detail.querySelector('[data-detail-next]').addEventListener('click', function () { showSlide(slide + 1); });

    document.addEventListener('languagechange', fill);
})();
