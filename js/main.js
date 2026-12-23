// Peluma Medical Center - Main JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (window.lucide) lucide.createIcons();

    // 2. Scroll-aware Header: Top bar hides when scrolling, Logo + Menu stay hung
    const siteHeader = document.getElementById('site-header');
    const handleScroll = () => {
        if (!siteHeader) return;
        if (window.scrollY > 40) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 3. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    const mobileSvcToggle = document.getElementById('mobile-services-toggle');
    const mobileSvcPanel = document.getElementById('mobile-services-panel');
    const mobileSvcChevron = document.getElementById('mobile-services-chevron');
    if (mobileSvcToggle && mobileSvcPanel) {
        mobileSvcToggle.addEventListener('click', () => {
            mobileSvcPanel.classList.toggle('hidden');
            if (mobileSvcChevron) mobileSvcChevron.classList.toggle('rotate-180');
        });
    }

    // 4. Hero 3-Image Carousel (Index Page)
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {
        if (!slides.length) return;
        currentSlide = (index + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    function startAutoSlide() {
        if (!slides.length) return;
        clearInterval(slideTimer);
        slideTimer = setInterval(() => showSlide(currentSlide + 1), 5500);
    }

    if (slides.length) {
        if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(currentSlide - 1); startAutoSlide(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(currentSlide + 1); startAutoSlide(); });
        dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); startAutoSlide(); }));
        showSlide(0);
        startAutoSlide();
    }

    document.addEventListener('DOMContentLoaded', () => {
        const carousel = document.querySelector('.hero-carousel');
        if (!carousel) return;

        const slides = carousel.querySelectorAll('.hero-slide');
        const dots = carousel.querySelectorAll('.hero-dot');
        const prevBtn = document.getElementById('hero-prev');
        const nextBtn = document.getElementById('hero-next');

        let currentIndex = 0;
        const slideInterval = 6500;
        let autoPlayTimer;

        function showSlide(index) {
            if (index >= slides.length) currentIndex = 0;
            else if (index < 0) currentIndex = slides.length - 1;
            else currentIndex = index;

            slides.forEach((slide, i) => {
                const isActive = i === currentIndex;
                slide.classList.toggle('active', isActive);

                if (isActive) {
                    const bgImg = slide.querySelector('.hero-bg-img');
                    if (bgImg) {
                        if (bgImg.loading === 'lazy') {
                            bgImg.loading = 'eager';
                        }
                        bgImg.style.animation = 'none';
                        void bgImg.offsetWidth;
                        bgImg.style.animation = '';
                    }
                }
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function nextSlide() {
            showSlide(currentIndex + 1);
        }

        function prevSlide() {
            showSlide(currentIndex - 1);
        }

        function startAutoPlay() {
            stopAutoPlay();
            autoPlayTimer = setInterval(nextSlide, slideInterval);
        }

        function stopAutoPlay() {
            if (autoPlayTimer) clearInterval(autoPlayTimer);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                startAutoPlay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                startAutoPlay();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                startAutoPlay();
            });
        });

        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        showSlide(0);
        startAutoPlay();
    });

    // 5. Render Insurance Partners Grid (with attached image logos)
    const insGrid = document.getElementById('insurance-grid');
    if (insGrid && typeof INSURANCE_PARTNERS !== 'undefined') {
        insGrid.innerHTML = INSURANCE_PARTNERS.map(ins => `
            <div class="insurance-card bg-white rounded-2xl p-4 border border-slate-200 flex flex-col items-center justify-center text-center shadow-sm">
                <img src="${ins.img}" alt="${ins.name} logo" class="w-full h-16 object-contain mb-2">
                <span class="text-xs font-bold text-blue-950">${ins.name}</span>
            </div>
        `).join('');
    }

    // 6. Populate Service Detail Page (service-detail.html?service=...)
    const detailRoot = document.getElementById('service-detail-root');
    if (detailRoot && typeof getService === 'function') {
        const params = new URLSearchParams(window.location.search);
        const key = params.get('service') || 'outpatient';
        const s = getService(key);
        document.title = `${s.title} | Peluma Medical Center`;

        const relatedDocs = (typeof DOCTORS_DATA !== 'undefined')
            ? DOCTORS_DATA.filter(d => (s.docKeys || []).includes(d.deptKey)).slice(0, 3)
            : [];

        detailRoot.innerHTML = `
            <section class="relative bg-blue-950 text-white py-16 overflow-hidden">
                <img src="${s.image || 'images/hero-1.jpg'}" alt="${s.title}" class="absolute inset-0 w-full h-full object-cover opacity-25">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <nav class="text-xs text-blue-200 mb-4 flex items-center gap-2">
                        <a href="index.html" class="hover:text-white">Home</a>
                        <span>/</span>
                        <a href="services.html" class="hover:text-white">Our Services</a>
                        <span>/</span>
                        <span class="text-white font-semibold">${s.title}</span>
                    </nav>
                    <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">${s.title}</h1>
                    <p class="text-lg text-blue-100 max-w-2xl mb-6">${s.subtitle}</p>
                    <a href="appointments.html?service=${encodeURIComponent(s.title)}" class="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition">
                        <i data-lucide="calendar-plus" class="w-5 h-5"></i>
                        Book Appointment for this Service
                    </a>
                </div>
            </section>
            <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-12 gap-10">
                <div class="lg:col-span-8 space-y-8">
                    <div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                        <h2 class="text-2xl font-bold text-blue-950 mb-3">Service Overview</h2>
                        <p class="text-slate-600 leading-relaxed">${s.overview}</p>
                    </div>
                    <div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                        <h2 class="text-2xl font-bold text-blue-950 mb-4">What We Offer</h2>
                        <ul class="grid sm:grid-cols-2 gap-3">
                            ${(s.offerings || []).map(item => `
                                <li class="flex items-start gap-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-100">
                                    <i data-lucide="check-circle-2" class="w-5 h-5 text-sky-600 shrink-0 mt-0.5"></i>
                                    <span class="text-sm font-medium text-slate-700">${item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div class="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                        <h2 class="text-xl font-bold text-blue-950 mb-4">Common Conditions Treated</h2>
                        <div class="flex flex-wrap gap-2">
                            ${(s.conditions || []).map(c => `<span class="px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-800 text-sm font-semibold border border-sky-200">${c}</span>`).join('')}
                        </div>
                    </div>
                    ${relatedDocs.length ? `
                    <div>
                        <h2 class="text-2xl font-bold text-blue-950 mb-4">Available Specialists</h2>
                        <div class="grid sm:grid-cols-2 gap-5">
                            ${relatedDocs.map(doc => `
                                <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start gap-4">
                                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-900 to-sky-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
                                        ${doc.name.split(' ').slice(1,3).map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h3 class="font-bold text-blue-950">${doc.name}</h3>
                                        <p class="text-xs font-semibold text-sky-600">${doc.specialty}</p>
                                        <p class="text-xs text-slate-500 mt-1">${doc.qualification} • ${doc.experience}</p>
                                        <a href="appointments.html?service=${encodeURIComponent(s.title)}&doctor=${encodeURIComponent(doc.name)}" class="inline-block mt-2 text-xs font-bold text-blue-800 hover:underline">Book with Doctor &rarr;</a>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>` : ''}
                </div>
                <aside class="lg:col-span-4 space-y-6">
                    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                        <h3 class="font-bold text-blue-950 text-lg mb-2 flex items-center gap-2"><i data-lucide="clock" class="w-5 h-5 text-sky-600"></i> Operating Hours</h3>
                        <p class="text-sm text-slate-600 leading-relaxed mb-4">${s.hours}</p>
                        <a href="appointments.html?service=${encodeURIComponent(s.title)}" class="w-full block text-center bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition">Schedule Appointment</a>
                    </div>
                    <div class="bg-red-50 rounded-2xl p-6 border border-red-200">
                        <h3 class="font-bold text-red-700 text-lg mb-2 flex items-center gap-2"><i data-lucide="phone-call" class="w-5 h-5"></i> 24/7 Emergency</h3>
                        <p class="text-sm text-red-800/80 mb-4">For urgent medical assistance, call our emergency hotline immediately.</p>
                        <a href="tel:+254700911911" class="w-full block text-center bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition">+254 700 911 911</a>
                    </div>
                </aside>
            </section>
        `;
        if (window.lucide) lucide.createIcons();
    }

    // 7. Doctors Directory Filter (doctors.html)
    const doctorsGrid = document.getElementById('doctors-grid');
    if (doctorsGrid && typeof DOCTORS_DATA !== 'undefined') {
        const renderDocs = (filter = 'all') => {
            const list = filter === 'all' ? DOCTORS_DATA : DOCTORS_DATA.filter(d => d.deptKey === filter);
            doctorsGrid.innerHTML = list.map(doc => `
                <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition flex flex-col">
                    <div class="flex items-center gap-4 mb-4">
                        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-900 to-sky-500 text-white flex items-center justify-center font-bold text-xl shrink-0">
                            ${doc.name.split(' ').slice(1,3).map(n => n[0]).join('')}
                        </div>
                        <div>
                            <h3 class="font-bold text-blue-950 text-lg leading-tight">${doc.name}</h3>
                            <p class="text-sm font-semibold text-sky-600">${doc.specialty}</p>
                        </div>
                    </div>
                    <div class="space-y-2 text-sm text-slate-600 flex-grow mb-5">
                        <p class="flex items-center gap-2"><i data-lucide="award" class="w-4 h-4 text-sky-500"></i> ${doc.qualification}</p>
                        <p class="flex items-center gap-2"><i data-lucide="briefcase" class="w-4 h-4 text-sky-500"></i> ${doc.experience} Experience</p>
                        <p class="flex items-center gap-2"><i data-lucide="clock" class="w-4 h-4 text-sky-500"></i> ${doc.availability}</p>
                    </div>
                    <a href="appointments.html?service=${encodeURIComponent(doc.specialty)}&doctor=${encodeURIComponent(doc.name)}" class="w-full text-center bg-blue-50 hover:bg-blue-900 hover:text-white text-blue-900 font-semibold py-2.5 rounded-xl transition text-sm">Book Appointment</a>
                </div>
            `).join('');
            if (window.lucide) lucide.createIcons();
        };
        renderDocs('all');

        document.querySelectorAll('.doc-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.doc-filter-btn').forEach(b => {
                    b.classList.remove('bg-blue-900', 'text-white', 'border-blue-900');
                    b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
                });
                btn.classList.add('bg-blue-900', 'text-white', 'border-blue-900');
                btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
                renderDocs(btn.dataset.filter);
            });
        });
    }

    // 8. Confirmation Modal Helper
    const modal = document.getElementById('confirmation-modal');
    const modalClose = document.getElementById('modal-close-btn');
    if (modalClose && modal) {
        modalClose.addEventListener('click', () => modal.classList.add('hidden'));
    }
    const showModal = (title, message) => {
        if (!modal) return alert(`${title}\n\n${message}`);
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-message').textContent = message;
        modal.classList.remove('hidden');
    };

    // 9. Appointment Form (appointments.html)
    const apptForm = document.getElementById('appointment-form');
    if (apptForm) {
        const params = new URLSearchParams(window.location.search);
        const preService = params.get('service');
        const preDoctor = params.get('doctor');
        const svcSel = document.getElementById('appt-service');
        const docSel = document.getElementById('appt-doctor');
        const dateInp = document.getElementById('appt-date');
        if (dateInp) dateInp.min = new Date().toISOString().split('T')[0];
        if (preService && svcSel) {
            Array.from(svcSel.options).forEach(opt => {
                if (opt.value.toLowerCase().includes(preService.toLowerCase().split(' ')[0])) opt.selected = true;
            });
        }
        if (preDoctor && docSel) {
            Array.from(docSel.options).forEach(opt => {
                if (opt.value === preDoctor) opt.selected = true;
            });
        }
        apptForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('appt-name').value;
            const service = svcSel.value;
            const date = dateInp.value;
            const time = document.getElementById('appt-time').value;
            showModal('Appointment Request Received!', `Thank you, ${name}. Your request for ${service} on ${date} at ${time} has been received. Our patient care desk will call you shortly to confirm.`);
            apptForm.reset();
        });
    }

    // 10. Contact Form (contact.html)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            showModal('Message Sent!', 'Thank you for contacting Peluma Medical Center. Our team will respond promptly.');
            contactForm.reset();
        });
    }
});
