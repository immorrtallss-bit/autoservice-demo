document.addEventListener('DOMContentLoaded', () => {

    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .header-actions .btn');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.getElementById('header').offsetHeight;
                const top = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    const selectButtons = document.querySelectorAll('.btn-select');
    const serviceSelect = document.getElementById('service-select');

    if (selectButtons.length > 0 && serviceSelect) {
        selectButtons.forEach(button => {
            button.addEventListener('click', () => {
                const serviceName = button.getAttribute('data-service');
                if (serviceName) {
                    serviceSelect.value = serviceName;
                    serviceSelect.style.borderColor = 'var(--accent)';
                    setTimeout(() => serviceSelect.style.borderColor = '', 1500);

                    const bookingSection = document.getElementById('booking');
                    if (bookingSection) {
                        const headerHeight = document.getElementById('header').offsetHeight;
                        const top = bookingSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
                        window.scrollTo({ top, behavior: 'smooth' });
                    }
                }
            });
        });
    }

    const toastContainer = document.getElementById('toast-container');
    function showToast(title, message) {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<div class="toast-icon">✓</div><div class="toast-content"><div class="toast-title">${title}</div><div class="toast-message">${message}</div></div>`;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Заявка успешно отправлена!', 'Мастер-приёмщик свяжется с вами в течение 5 минут.');
            bookingForm.reset();
        });
    }

});