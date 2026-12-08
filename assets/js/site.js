// Shared behaviour for every page:
//   1. Back-to-top button (appears after scrolling down)
//   2. Image viewer: click any project image to see it full screen
//   3. 3D models: show a picture first, load the Sketchfab viewer only when asked
document.addEventListener('DOMContentLoaded', function () {

    // ---------- Header height -> CSS variable (used for menu-click scrolling) ----------
    var header = document.querySelector('.site-header');
    function setHeaderHeight() {
        if (header) {
            document.documentElement.style.setProperty('--header-h', Math.round(header.getBoundingClientRect().height) + 'px');
        }
    }
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
    window.addEventListener('load', setHeaderHeight);

    // ---------- 1. Back to top ----------
    var toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.className = 'back-to-top';
    toTop.setAttribute('aria-label', 'Back to top');
    toTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i><span>Top</span>';
    document.body.appendChild(toTop);

    function updateToTop() {
        toTop.classList.toggle('is-visible', window.scrollY > 700);
    }
    window.addEventListener('scroll', updateToTop, { passive: true });
    updateToTop();

    toTop.addEventListener('click', function () {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        var main = document.querySelector('main');
        if (main) { main.focus({ preventScroll: true }); }
    });

    // ---------- Work dropdown: Escape closes it ----------
    document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
        dd.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                dd.classList.add('is-closed');
                var trigger = dd.querySelector('.nav-link');
                if (trigger) { trigger.focus(); }
            }
        });
        dd.addEventListener('mouseleave', function () { dd.classList.remove('is-closed'); });
        dd.addEventListener('focusout', function (e) {
            if (!dd.contains(e.relatedTarget)) { dd.classList.remove('is-closed'); }
        });
    });

    // ---------- Homepage: highlight Work / About / Contact while that section is on screen ----------
    var sectionLinks = Array.prototype.filter.call(
        document.querySelectorAll('.site-header nav .nav-link'),
        function (a) { var h = a.getAttribute('href') || ''; return h.charAt(0) === '#' && h.length > 1; }
    );
    if (sectionLinks.length && 'IntersectionObserver' in window) {
        var linkFor = {};
        sectionLinks.forEach(function (a) {
            var s = document.getElementById(a.getAttribute('href').slice(1));
            if (s) { linkFor[s.id] = a; }
        });
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var link = linkFor[entry.target.id];
                if (!link) { return; }
                link.classList.toggle('is-current', entry.isIntersecting);
                if (entry.isIntersecting) { link.setAttribute('aria-current', 'location'); }
                else { link.removeAttribute('aria-current'); }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });   // a thin band across the middle of the screen
        Object.keys(linkFor).forEach(function (id) { spy.observe(document.getElementById(id)); });
    }

    // ---------- 2. Image viewer ----------
    // Any image inside <main> that isn't already a link can be enlarged.
    var images = Array.prototype.filter.call(
        document.querySelectorAll('main img'),
        function (img) { return !img.closest('a') && !img.closest('.embed-3d') && !img.hasAttribute('data-no-zoom'); }
    );

    if (images.length) {
        var box = document.createElement('div');
        box.className = 'lightbox';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', 'Image viewer');
        box.hidden = true;
        box.innerHTML =
            '<button type="button" class="lightbox-btn lightbox-close" aria-label="Close image viewer"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
            '<button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>' +
            '<figure class="lightbox-figure"><img class="lightbox-img" alt=""><figcaption class="lightbox-caption"></figcaption></figure>' +
            '<button type="button" class="lightbox-btn lightbox-next" aria-label="Next image"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>' +
            '<p class="lightbox-count" aria-live="polite"></p>';
        document.body.appendChild(box);

        var bigImg = box.querySelector('.lightbox-img');
        var caption = box.querySelector('.lightbox-caption');
        var count = box.querySelector('.lightbox-count');
        var btnClose = box.querySelector('.lightbox-close');
        var btnPrev = box.querySelector('.lightbox-prev');
        var btnNext = box.querySelector('.lightbox-next');
        var current = 0;
        var opener = null;

        if (images.length < 2) { btnPrev.hidden = true; btnNext.hidden = true; }

        function captionFor(img) {
            // Prefer a visible caption next to the image, fall back to its description.
            var fig = img.closest('figure');
            if (fig) {
                var fc = fig.querySelector('figcaption');
                if (fc && fc.textContent.trim()) { return fc.textContent.trim(); }
            }
            return img.getAttribute('alt') || '';
        }

        function show(i) {
            current = (i + images.length) % images.length;
            var img = images[current];
            // the src attribute is always the full-size original
            bigImg.src = img.getAttribute('src');
            bigImg.alt = img.getAttribute('alt') || '';
            caption.textContent = captionFor(img);
            count.textContent = images.length > 1 ? (current + 1) + ' / ' + images.length : '';
        }

        function open(i, trigger) {
            opener = trigger || null;
            show(i);
            box.hidden = false;
            document.body.style.overflow = 'hidden';
            document.body.classList.add('lightbox-open');
            btnClose.focus();
        }

        function close() {
            box.hidden = true;
            bigImg.removeAttribute('src');
            document.body.style.overflow = '';
            document.body.classList.remove('lightbox-open');
            if (opener) { opener.focus(); }
        }

        images.forEach(function (img, i) {
            img.classList.add('zoomable');
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', 'Enlarge image: ' + (img.getAttribute('alt') || 'project image'));
            img.addEventListener('click', function () { open(i, img); });
            img.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i, img); }
            });
        });

        btnClose.addEventListener('click', close);
        btnPrev.addEventListener('click', function () { show(current - 1); });
        btnNext.addEventListener('click', function () { show(current + 1); });
        box.addEventListener('click', function (e) {
            if (e.target === box) { close(); }
        });

        document.addEventListener('keydown', function (e) {
            if (box.hidden) { return; }
            if (e.key === 'Escape') { close(); }
            else if (e.key === 'ArrowLeft' && images.length > 1) { show(current - 1); }
            else if (e.key === 'ArrowRight' && images.length > 1) { show(current + 1); }
            else if (e.key === 'Tab') {
                // keep keyboard focus inside the viewer
                var focusable = Array.prototype.filter.call(box.querySelectorAll('button'), function (b) { return !b.hidden; });
                var first = focusable[0];
                var last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });

        // simple swipe on phones
        var touchX = null;
        box.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
        box.addEventListener('touchend', function (e) {
            if (touchX === null || images.length < 2) { return; }
            var dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) { show(current + (dx < 0 ? 1 : -1)); }
            touchX = null;
        });
    }

    // ---------- 3. 3D models ----------
    // The picture shows first. The Sketchfab viewer starts loading quietly in the background
    // as soon as the reader scrolls near it, hidden under the picture, so it's ready when they
    // click "View in 3D". If it isn't ready yet, a "Loading 3D model…" message shows instead.
    function prepare3d(wrap) {
        if (wrap.querySelector('iframe')) { return wrap.querySelector('iframe'); }
        var frame = document.createElement('iframe');
        frame.src = wrap.getAttribute('data-src') + '?autostart=1&ui_hint=0';
        frame.title = wrap.getAttribute('data-title') || 'Interactive 3D model';
        frame.setAttribute('allow', 'autoplay; fullscreen; xr-spatial-tracking');
        frame.setAttribute('allowfullscreen', '');
        frame.className = 'embed-3d-frame';
        frame.setAttribute('tabindex', '-1');
        frame.addEventListener('load', function () { wrap.classList.add('is-ready'); });
        wrap.insertBefore(frame, wrap.firstChild);
        return frame;
    }
    var wraps3d = document.querySelectorAll('.embed-3d');
    if ('IntersectionObserver' in window) {
        var near = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { prepare3d(entry.target); near.unobserve(entry.target); }
            });
        }, { rootMargin: '800px 0px' });
        wraps3d.forEach(function (w) { near.observe(w); });
    }
    wraps3d.forEach(function (wrap) {
        var button = wrap.querySelector('.embed-3d-button');
        if (!button) { return; }
        var loading = document.createElement('span');
        loading.className = 'embed-3d-loading';
        loading.setAttribute('role', 'status');
        loading.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Loading 3D model…';
        wrap.appendChild(loading);
        button.addEventListener('click', function () {
            var frame = prepare3d(wrap);
            wrap.classList.add('is-live');
            frame.removeAttribute('tabindex');
            frame.focus();
        });
    });
});
