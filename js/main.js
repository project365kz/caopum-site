/* ===== ЦАОПУМ v2 — JavaScript ===== */
document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initBurger();
    initScrollReveal();
    initAccordion();
    initSmoothScroll();
    initForm();
});

/* Nav scroll effect */
function initNav() {
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
}

/* Mobile burger */
function initBurger() {
    const burger = document.getElementById('burger');
    const mob = document.getElementById('mob');

    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        mob.classList.toggle('open');
        document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });

    mob.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            burger.classList.remove('open');
            mob.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* Scroll reveal */
function initScrollReveal() {
    const els = document.querySelectorAll('.anim');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

    els.forEach(el => observer.observe(el));
}

/* Accordion */
function initAccordion() {
    document.querySelectorAll('.acc__head').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const wasActive = item.classList.contains('active');

            // Close all
            item.parentElement.querySelectorAll('.acc__item').forEach(i => {
                i.classList.remove('active');
            });

            // Toggle clicked
            if (!wasActive) {
                item.classList.add('active');
            }
        });
    });
}

/* Smooth scroll */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* Form */
function initForm() {
    const form = document.getElementById('joinForm');
    if (!form) return;

    // Phone mask
    const phone = document.getElementById('phone');
    if (phone) {
        phone.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length > 0 && (v[0] === '7' || v[0] === '8')) {
                v = v.substring(0, 11);
                let f = '+7';
                if (v.length > 1) f += ' (' + v.substring(1, 4);
                if (v.length > 4) f += ') ' + v.substring(4, 7);
                if (v.length > 7) f += '-' + v.substring(7, 9);
                if (v.length > 9) f += '-' + v.substring(9, 11);
                e.target.value = f;
            }
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Отправка...';
        btn.disabled = true;

        setTimeout(() => {
            form.classList.add('success');
            form.innerHTML = `
                <div class="form-ok">
                    <div class="form-ok__icon">&#10003;</div>
                    <h3>Заявка отправлена!</h3>
                    <p>Мы свяжемся с вами в ближайшее время</p>
                </div>
            `;
        }, 1200);
    });
}
