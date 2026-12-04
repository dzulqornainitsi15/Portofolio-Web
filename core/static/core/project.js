(function () {
    var projects = [
        {
            title: 'Infrastruktur, dalam fokus.',
            summary: 'Konsep dasbor pemantauan untuk melihat kesehatan sistem dengan lebih jelas.',
            overview: 'Dasbor ini merangkum ketersediaan layanan, kapasitas host, dan aktivitas jaringan dalam satu tampilan. Insiden ditampilkan lebih dulu, lalu sinyal pendukung di dekatnya.',
            highlights: ['Status layanan dan host sekilas pandang', 'Aktivitas jaringan beserta ketersediaan', 'Ringkasan status yang mudah dipindai'],
            images: ['server-room.jpg', 'network-router.jpg', 'developer-desk.jpg']
        },
        {
            title: 'Peta jaringan.',
            summary: 'Studi visual tentang bagaimana perangkat dan koneksi saling terhubung.',
            overview: 'Peta ini memperlihatkan bagaimana perangkat, tautan, dan lalu lintas saling berhubungan. Dari gambaran besar topologi, pembaca bisa turun ke satu koneksi yang perlu diperiksa.',
            highlights: ['Hubungan antarperangkat yang mudah dibaca', 'Topologi dari gambaran umum hingga detail', 'Penanda status untuk investigasi cepat'],
            images: ['network-router.jpg', 'server-room.jpg', 'developer-desk.jpg']
        },
        {
            title: 'Ruang kerja yang lebih jelas.',
            summary: 'Ruang fokus untuk belajar, membuat, dan terus memperbaiki.',
            overview: 'Ruang kerja ini tempat ide dicoba, dibangun, dan diperbaiki. Fokusnya kerapian dan kejelasan, supaya setiap perubahan mudah ditelusuri.',
            highlights: ['Lingkungan kerja yang rapi', 'Iterasi kecil dan sering', 'Dokumentasi yang mudah diikuti'],
            images: ['developer-desk.jpg', 'server-room.jpg', 'network-router.jpg']
        }
    ];

    var grid = document.getElementById('project-grid');
    var detail = document.getElementById('project-detail');
    if (!grid || !detail) { return; }

    var current = 0;
    var slide = 0;
    var image = document.getElementById('detail-image');

    function showSlide(i) {
        var list = projects[current].images;
        slide = (i + list.length) % list.length;
        image.src = '/static/core/images/' + list[slide];
    }

    function open(index) {
        current = index;
        var p = projects[index];
        document.getElementById('detail-title').textContent = p.title;
        document.getElementById('detail-summary').textContent = p.summary;
        document.getElementById('detail-overview').textContent = p.overview;
        var list = document.getElementById('detail-highlights');
        list.innerHTML = '';
        p.highlights.forEach(function (h) {
            var li = document.createElement('li');
            li.textContent = h;
            list.appendChild(li);
        });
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
})();
