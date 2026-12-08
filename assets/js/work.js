// Handles opening and closing project modals triggered by header links or work cards.
document.addEventListener('DOMContentLoaded', function () {
    var openers = document.querySelectorAll('[data-project-modal]');
    var modals = document.querySelectorAll('.work-modal');
    var lastTrigger = null;

    function openModal(id, trigger) {
        var modal = document.getElementById('work-modal-' + id);
        if (!modal) {
            return false;
        }
        lastTrigger = trigger || null;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        var closeBtn = modal.querySelector('.work-modal-close');
        if (closeBtn) {
            closeBtn.focus();
        }
        return true;
    }

    function closeModal(modal) {
        if (!modal) {
            return;
        }
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    }

    openers.forEach(function (opener) {
        opener.addEventListener('click', function (event) {
            var id = opener.getAttribute('data-project-modal');
            var modal = document.getElementById('work-modal-' + id);
            if (!modal) {
                return;
            }
            event.preventDefault();
            openModal(id, opener);
        });
    });

    modals.forEach(function (modal) {
        var closeBtn = modal.querySelector('.work-modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                closeModal(modal);
            });
        }
        modal.addEventListener('click', function (event) {
            if (event.target === modal) {
                closeModal(modal);
            }
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') {
            return;
        }
        modals.forEach(function (modal) {
            if (!modal.classList.contains('hidden')) {
                closeModal(modal);
            }
        });
    });
});