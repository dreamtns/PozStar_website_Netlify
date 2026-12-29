(function () {
    'use strict';

    var korean = document.documentElement.lang === 'ko';
    var categoryLabels = {
        '3.5 Ton Class': '3.5톤급', '6 Ton Class': '6톤급',
        '16 Ton Class': '16톤급', '20 Ton Class': '20톤급',
        'Swing Boom': '스윙 붐', 'Swing Arm': '스윙 암',
        'Rotate Link': '회전링크', 'Tilt Rotator': '틸트로테이터',
        'Bucket Replacement': '버킷 교체',
        'Two Machines': '굴착기 2대 설치', 'Three Machines': '굴착기 3대 설치'
    };
    function categoryLabel(category) { return korean ? categoryLabels[category] || category : category; }
    function installationStatus(count, category) {
        if (korean) return '설치 사례 ' + count + '건 · ' + (category ? categoryLabel(category) : '전체 유형');
        return count + (count === 1 ? ' installation' : ' installations') + ' · ' + (category || 'All categories');
    }

    var filters = document.getElementById('case-filters');
    var cases = Array.from(document.querySelectorAll('[data-case-study]'));
    var status = document.getElementById('case-status');
    var empty = document.getElementById('case-empty');
    if (!filters || !cases.length) return;

    // Folder categories are generated with the gallery; additional article tags also work.
    var categories = (filters.dataset.categories || '').split('|').filter(Boolean);
    var caseCategories = cases.map(function (entry) {
        return entry.dataset.categories.split('|').map(function (value) { return value.trim(); }).filter(Boolean);
    });
    caseCategories.forEach(function (values) {
        values.forEach(function (value) {
            if (categories.indexOf(value) === -1) categories.push(value);
        });
    });

    ['All Installations'].concat(categories).forEach(function (category, index) {
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = index === 0 && korean ? '전체 설치 사례' : categoryLabel(category);
        button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        button.setAttribute('aria-controls', 'case-gallery');
        button.addEventListener('click', function () {
            var count = 0;
            cases.forEach(function (entry, caseIndex) {
                var match = index === 0 || caseCategories[caseIndex].indexOf(category) !== -1;
                entry.hidden = !match;
                if (match) count += 1;
            });
            filters.querySelectorAll('button').forEach(function (filter) {
                filter.setAttribute('aria-pressed', filter === button ? 'true' : 'false');
            });
            status.textContent = installationStatus(count, index === 0 ? null : category);
            empty.hidden = count > 0;
        });
        filters.appendChild(button);
    });
    filters.hidden = false;
    status.textContent = installationStatus(cases.length);

    var viewer = document.getElementById('case-viewer');
    var photo = document.getElementById('case-viewer-photo');
    var caption = document.getElementById('case-viewer-caption');
    if (!viewer || typeof viewer.showModal !== 'function') return;

    var currentLinks = [];
    var currentIndex = 0;
    var previous = document.getElementById('case-viewer-previous');
    var next = document.getElementById('case-viewer-next');
    var stage = document.getElementById('case-viewer-stage');
    var loading = document.getElementById('case-viewer-loading');
    var photoRequest = 0;
    var zoom = 1;

    function setZoom(value) {
        zoom = Math.max(1, Math.min(1.25, value));
        photo.style.setProperty('--case-photo-zoom', zoom.toFixed(2));
    }

    function showPhoto(index) {
        currentIndex = (index + currentLinks.length) % currentLinks.length;
        var link = currentLinks[currentIndex];
        var request = ++photoRequest;
        setZoom(1);
        photo.hidden = true;
        // Clear the previous bitmap before fetching/decoding the selection.
        photo.removeAttribute('src');
        stage.setAttribute('aria-busy', 'true');
        loading.textContent = korean ? '사진을 불러오는 중…' : 'Loading photo…';
        loading.hidden = false;
        photo.src = link.href;
        photo.alt = link.dataset.caption;
        caption.textContent = link.dataset.caption;
        previous.hidden = next.hidden = currentLinks.length < 2;
        photo.decode().then(function () {
            if (request !== photoRequest || !viewer.open) return;
            photo.hidden = false;
            loading.hidden = true;
            stage.setAttribute('aria-busy', 'false');
        }).catch(function () {
            if (request !== photoRequest || !viewer.open) return;
            loading.textContent = korean ? '사진을 불러올 수 없습니다. 다른 사진을 선택하거나 다시 열어 주세요.' : 'Unable to load this photo. Try another photo or reopen it.';
            stage.setAttribute('aria-busy', 'false');
        });
    }

    document.querySelectorAll('.case-study__photos a').forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            currentLinks = Array.from(link.closest('.case-study__photos').querySelectorAll('a'));
            showPhoto(currentLinks.indexOf(link));
            viewer.showModal();
        });
    });
    document.getElementById('case-viewer-close').addEventListener('click', function () { viewer.close(); });
    previous.addEventListener('click', function () { showPhoto(currentIndex - 1); });
    next.addEventListener('click', function () { showPhoto(currentIndex + 1); });
    stage.addEventListener('wheel', function (event) {
        // Preserve the browser's own Ctrl+wheel / trackpad pinch zoom.
        if (event.ctrlKey || !event.deltaY) return;
        event.preventDefault();
        setZoom(zoom + (event.deltaY < 0 ? 0.025 : -0.025));
    }, { passive: false });
    viewer.addEventListener('close', function () {
        photoRequest += 1;
        photo.hidden = true;
        photo.removeAttribute('src');
        loading.hidden = true;
        stage.setAttribute('aria-busy', 'false');
        setZoom(1);
    });
    viewer.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            showPhoto(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
        }
        if (event.key === '+' || event.key === '=' || event.key === '-' || event.key === '0') {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            event.preventDefault();
            setZoom(event.key === '0' ? 1 : zoom + (event.key === '-' ? -0.025 : 0.025));
        }
    });
    viewer.addEventListener('click', function (event) {
        if (event.target.closest('button') || caption.contains(event.target)) return;
        if (event.target === photo) {
            // object-fit leaves empty space inside the image element. Test the
            // actual photo bounds, including its current zoom, instead.
            if (!photo.naturalWidth || !photo.naturalHeight) return;
            var bounds = photo.getBoundingClientRect();
            var fit = Math.min(bounds.width / photo.naturalWidth, bounds.height / photo.naturalHeight);
            var width = photo.naturalWidth * fit;
            var height = photo.naturalHeight * fit;
            var left = bounds.left + (bounds.width - width) / 2;
            var top = bounds.top + (bounds.height - height) / 2;
            if (event.clientX >= left && event.clientX <= left + width &&
                event.clientY >= top && event.clientY <= top + height) return;
        }
        viewer.close();
    });
})();
