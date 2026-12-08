// Mobile navigation toggle and event listeners.
document.addEventListener('DOMContentLoaded', function () {
    var navOpenButton = document.getElementById('navOpenButton');
    var navCloseButton = document.getElementById('navCloseButton');
    var navOverlay = document.getElementById('navOverlay');
    var navCloseLinks = document.querySelectorAll('.nav-close-link');

    // ---- Mobile navigation overlay ----
    function openNav() {
        if (!navOverlay) {
            return;
        }
        navOverlay.classList.remove('hidden');
        navOverlay.classList.add('flex');
        navOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (navCloseButton) {
            navCloseButton.focus();
        }
    }

    function closeNav() {
        if (!navOverlay) {
            return;
        }
        navOverlay.classList.add('hidden');
        navOverlay.classList.remove('flex');
        navOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (navOpenButton) {
        navOpenButton.addEventListener('click', openNav);
    }

    if (navCloseButton) {
        navCloseButton.addEventListener('click', closeNav);
    }

    navCloseLinks.forEach(function (link) {
        link.addEventListener('click', closeNav);
    });

    if (navOverlay) {
        navOverlay.addEventListener('click', function (event) {
            if (event.target === navOverlay) {
                closeNav();
            }
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeNav();
        }
    });
});