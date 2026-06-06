const navToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('[data-nav-links]');
const filterButtons = document.querySelectorAll('.filter-btn');
const stickerCards = document.querySelectorAll('.sticker-card');
const copyButtons = document.querySelectorAll('[data-copy]');
const launchForm = document.querySelector('[data-launch-form]');
const formStatus = document.querySelector('[data-form-status]');
const counters = document.querySelectorAll('[data-counter]');
const progressBar = document.querySelector('[data-progress-bar]');
const progressLabel = document.querySelector('[data-progress-label]');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');

        stickerCards.forEach((card) => {
            const categories = card.dataset.category || '';
            const shouldShow = filter === 'all' || categories.includes(filter);
            card.classList.toggle('is-hidden', !shouldShow);
        });
    });
});

copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
        const value = button.dataset.copy;
        const originalText = button.textContent;

        try {
            await navigator.clipboard.writeText(value);
            button.textContent = 'Copied';
        } catch (error) {
            button.textContent = 'Copy failed';
        }

        window.setTimeout(() => {
            button.textContent = originalText;
        }, 1600);
    });
});

if (launchForm && formStatus) {
    launchForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(launchForm);
        const value = String(formData.get('walletOrEmail') || '').trim();

        if (!value) {
            formStatus.textContent = 'Add a wallet, email, or X handle to join alerts.';
            return;
        }

        launchForm.reset();
        formStatus.textContent = 'You are on the CupVault launch list. Watch for Round 001 proof.';
    });
}

const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(value);
};

const animateCounter = (counter) => {
    const target = Number(counter.dataset.target || 0);
    const duration = 1100;
    const startedAt = performance.now();

    const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = formatCurrency(Math.round(target * eased));

        if (progress < 1) {
            requestAnimationFrame(tick);
        }
    };

    requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.35 });

    counters.forEach((counter) => counterObserver.observe(counter));
} else {
    counters.forEach(animateCounter);
}

if (progressBar && progressLabel) {
    let progress = 68;

    window.setInterval(() => {
        progress = progress >= 78 ? 64 : progress + 1;
        progressBar.style.width = `${progress}%`;
        progressLabel.textContent = `${progress}%`;
    }, 2200);
}
