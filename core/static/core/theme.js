(function () {
    var root = document.documentElement;
    var button = document.querySelector('.theme-toggle');
    if (!button) { return; }
    var label = button.querySelector('.theme-toggle__label');

    function render() {
        var isDark = root.classList.contains('dark');
        label.textContent = isDark ? 'Gelap' : 'Terang';
        button.setAttribute('aria-label', isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
    }

    button.addEventListener('click', function () {
        var isDark = root.classList.toggle('dark');
        try {
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch (e) {
            /* Tema tetap berganti walau penyimpanan tidak tersedia. */
        }
        render();
    });

    render();
})();
