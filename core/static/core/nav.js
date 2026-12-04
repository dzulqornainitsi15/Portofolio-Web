(function () {
    var links = document.querySelector('.nav-links');
    if (!links) { return; }
    var pill = links.querySelector('.nav-active-pill');
    var active = links.querySelector('.nav-link.is-active');
    if (!pill || !active) { return; }

    function place(left, width) {
        pill.style.width = width + 'px';
        pill.style.transform = 'translateX(' + left + 'px)';
    }

    function snapTo(left, width) {
        pill.style.transition = 'none';
        place(left, width);
        pill.getBoundingClientRect();
        pill.style.transition = '';
    }

    function measure() {
        return { left: active.offsetLeft, width: active.offsetWidth };
    }

    function save(box) {
        try { sessionStorage.setItem('navPill', JSON.stringify(box)); } catch (e) {}
    }

    var target = measure();
    var shown = target;
    var previous = null;
    try { previous = JSON.parse(sessionStorage.getItem('navPill')); } catch (e) {}

    links.classList.add('has-pill');
    pill.style.visibility = 'visible';

    if (previous && typeof previous.left === 'number' && typeof previous.width === 'number') {
        snapTo(previous.left, previous.width);
    } else {
        snapTo(target.left, target.width);
    }
    place(target.left, target.width);
    save(target);

    function refresh() {
        var box = measure();
        if (box.left === shown.left && box.width === shown.width) { return; }
        shown = box;
        snapTo(box.left, box.width);
        save(box);
    }

    window.addEventListener('resize', refresh);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(refresh); }
})();
