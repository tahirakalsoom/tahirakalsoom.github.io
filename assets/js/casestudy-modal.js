// Handles opening/closing the case study modal.
document.addEventListener('DOMContentLoaded', function () {
    var triggers = document.querySelectorAll('[data-case-study]');
    var modal = document.getElementById('caseStudyModal');
    var frame = document.getElementById('caseStudyFrame');

    if (!modal || !frame || !triggers.length) {
        return;
    }

    var closeButton = modal.querySelector('.case-study-close');
    var lastTrigger = null;

    function openModal(url, trigger) {
        if (!url) {
            return;
        }

        lastTrigger = trigger || null;
        frame.src = url;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (closeButton) {
            closeButton.focus();
        }
    }

    function closeModal() {
        if (modal.classList.contains('hidden')) {
            return;
        }

        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        frame.src = 'about:blank';

        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    }

    window.closeCaseStudyModal = closeModal;

    triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function (event) {
            var url = trigger.getAttribute('data-case-study');

            if (!url) {
                return;
            }

            event.preventDefault();
            openModal(url, trigger);
        });
    });

    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});