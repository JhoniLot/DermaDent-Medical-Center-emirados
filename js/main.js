document.addEventListener('DOMContentLoaded', () => {
    // --- SCROLL ACTION FOR HEADER ---
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- MOBILE MENU TOGGLE ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('open');
            // Animate mobile icon burger lines
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (mobileMenuBtn.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // --- REVEAL ON SCROLL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4.5;
        revealElements.forEach(elem => {
            const elemTop = elem.getBoundingClientRect().top;
            if (elemTop < triggerBottom) {
                elem.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger initial check

    // --- TESTIMONIALS SLIDER ---
    const track = document.querySelector('.testimonial-track');
    const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
    const nextBtn = document.querySelector('.control-btn.next');
    const prevBtn = document.querySelector('.control-btn.prev');
    
    if (track && slides.length > 0) {
        let currentIndex = 0;

        const updateSlider = () => {
            const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
            // Under RTL, transform direction can vary. Keeping standard math handles it elegantly if styled correctly.
            const amountToMove = currentIndex * 100;
            track.style.transform = `translateX(${isRTL ? amountToMove : -amountToMove}%)`;
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                updateSlider();
            });
        }
    }

    // --- BOOKING MODALS & CTAS ---
    const modal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.open-booking');
    const closeModalBtn = document.querySelector('.modal-close');

    if (modal && openModalBtns.length > 0) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
            });
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    // --- BILINGUAL TRANSLATION DICTIONARY (EN <-> AR) ---
    const translations = {
        en: {
            "nav-home": "Home",
            "nav-services": "Services",
            "nav-about": "About Us",
            "nav-doctors": "Specialists",
            "nav-contact": "Contact Us",
            "cta-book": "Book Appointment",
            "hero-badge": "★ Sharjah's Premier Dermatology & Aesthetic Center",
            "hero-title": "Elevating Your <span>Natural Elegance</span> & Well-being",
            "hero-desc": "Experience state-of-the-art dermatological, aesthetic and dental treatments in Sharjah. Curated by globally renowned board-certified specialists.",
            "hero-btn-services": "Our Treatments",
            "hero-btn-tour": "Virtual Tour",
            "rating-text": "Rated 4.9/5 by 3,000+ Elite Clients across Sharjah and Dubai",
            "booking-title": "Direct Priority Booking",
            "label-name": "Full Name",
            "label-service": "Specialized Service",
            "label-date": "Preferred Date",
            "label-time": "Preferred Time",
            "option-dermatology": "Clinical & Cosmetic Dermatology",
            "option-facial": "Advanced Facial Treatments",
            "option-aesthetic": "Non-Surgical Aesthetics",
            "option-fillers": "Premium Dermal Fillers",
            "option-botox": "Precision Botox Cosmetic",
            "btn-submit": "Schedule VIP Consultation",
            "services-subtitle": "Pinnacle of Dermatology & Aesthetics",
            "services-title": "Signature VIP Treatments",
            "services-desc": "Unrivalled clinical and aesthetic procedures designed to bring out your best self, using world-class FDA-approved medical technology.",
            "srv1-title": "Clinical & Cosmetic Dermatology",
            "srv1-desc": "Expert treatment for all skin conditions, customized acne protocols, and gold-standard therapeutic dermatology.",
            "srv2-title": "Advanced Facial Treatments",
            "srv2-desc": "Indulge in premium medical-grade facials, chemical peels, and deep skin hydration for an immediate radiant glow.",
            "srv3-title": "Non-Surgical Aesthetics",
            "srv3-desc": "Non-invasive facial contouring, skin tightening, and advanced anti-aging procedures with minimal recovery time.",
            "srv4-title": "Premium Dermal Fillers",
            "srv4-desc": "Add volume, contour your cheeks, and plump your lips with FDA-approved, natural-looking dermal fillers.",
            "srv5-title": "Precision Botox Cosmetic",
            "srv5-desc": "Soften fine lines, prevent wrinkles, and achieve a refreshed, youthful expression with targeted injections.",
            "why-subtitle": "Why Elites Choose DermaDent",
            "why-title": "Pioneering Medical Excellence",
            "why-desc": "We represent the highest standard of skincare and clinical beauty in Sharjah, blending cutting-edge technology with bespoke patient comfort.",
            "f1-num": "01",
            "f1-title": "Board-Certified Specialists",
            "f1-desc": "Our team consists of highly experienced, internationally qualified doctors and surgeons committed to your safety.",
            "f2-num": "02",
            "f2-title": "Advanced Technology",
            "f2-desc": "We utilize the latest, safest medical-grade equipment in the region to guarantee optimal outcomes.",
            "f3-num": "03",
            "f3-title": "Bespoke Patient Experience",
            "f3-desc": "From our strategic Sheikh Zayed St location to private clinics, your confidentiality is paramount.",
            "doc-subtitle": "Elite Medical Team",
            "doc-title": "Meet Our Renowned Medical Specialists",
            "doc1-name": "Dr. Sarah Al-Mansoori",
            "doc1-spec": "Lead Dermatologist",
            "doc1-cred": "MD - Board Certified in Aesthetic Dermatology",
            "doc2-name": "Dr. Alexander Sterling",
            "doc2-spec": "Laser & Aesthetic Specialist",
            "doc2-cred": "Member of the American Academy of Dermatology",
            "doc3-name": "Dr. Yasmin Farook",
            "doc3-spec": "Dental Aesthetics Expert",
            "doc3-cred": "DDS, MSc - Hollywood Smile Specialist",
            "test-subtitle": "Client Testimonials",
            "test-title": "Stories of Care & Trust",
            "t1-quote": "\"The absolute best dermatology treatment I've had in Sharjah. The medical team is highly professional and the results are natural and flawless.\"",
            "t1-author": "Mariam Al-Qasimi",
            "t1-loc": "Sharjah, UAE",
            "t2-quote": "\"Clean, professional, and very welcoming environment. The Botox and fillers consultations were incredibly detailed and gave me full confidence.\"",
            "t2-author": "Hamad Al-Mazrouei",
            "t2-loc": "Sharjah, UAE",
            "modal-title": "Request Priority Consultation",
            "modal-desc": "Fill in the details below and our VIP concierge will contact you within 15 minutes to confirm your priority slot.",
            "footer-nav-title": "Navigation",
            "footer-dept-title": "Departments",
            "footer-contact-title": "Contact & Location",
            "footer-address": "9C27+PP3 - Sheikh Zayed St - Dasman - Halwan - Sharjah - UAE",
            "footer-phone": "+971 6 566 4499",
            "footer-hours": "Daily: 11:00 AM - 8:00 PM"
        },
        ar: {
            "nav-home": "الرئيسية",
            "nav-services": "خدماتنا",
            "nav-about": "من نحن",
            "nav-doctors": "أطباؤنا",
            "nav-contact": "اتصل بنا",
            "cta-book": "احجز موعداً",
            "hero-badge": "★ المركز الرائد للأمراض الجلدية والتجميل في الشارقة",
            "hero-title": "الارتقاء بـ <span>جمالك الطبيعي</span> وصحتك",
            "hero-desc": "اختبر أحدث علاجات الجلدية والتجميل والأسنان في الشارقة، تحت إشراف نخبة من الأخصائيين المعتمدين دولياً في شارع الشيخ زايد.",
            "hero-btn-services": "علاجاتنا المتميزة",
            "hero-btn-tour": "جولة افتراضية",
            "rating-text": "مصنف ٤.٩/٥ بواسطة أكثر من ٣٠٠٠ عميل مميز في الشارقة ودبي",
            "booking-title": "الحجز المباشر ذو الأولوية",
            "label-name": "الاسم الكامل",
            "label-service": "الخدمة الطبية المتخصصة",
            "label-date": "التاريخ المفضل",
            "label-time": "الوقت المفضل",
            "option-dermatology": "علاج الأمراض الجلدية وتجميل البشرة",
            "option-facial": "علاجات الوجه المتقدمة",
            "option-aesthetic": "العلاجات التجميلية غير الجراحية",
            "option-fillers": "حقن الفيلر الفاخرة",
            "option-botox": "حقن البوتوكس الدقيقة",
            "btn-submit": "جدولة استشارة كبار الشخصيات",
            "services-subtitle": "قمة الرعاية الجلدية والتجميلية",
            "services-title": "خدمات مركز ديرمادنت المتخصصة",
            "services-desc": "إجراءات طبية وتجميلية لا مثيل لها مصممة للارتقاء بصحتك وجمالك باستخدام تكنولوجيا معتمدة عالمياً.",
            "srv1-title": "علاج الأمراض الجلدية وتجميل البشرة",
            "srv1-desc": "علاج خبير لجميع الحالات الجلدية، بروتوكولات مخصصة لحب الشباب، وعلاجات جلدية معيارية.",
            "srv2-title": "علاجات الوجه المتقدمة",
            "srv2-desc": "دللي بشرتك بعلاجات الوجه الطبية الفاخرة، والتقشير الكيميائي، والترطيب العميق لإشراقة فورية.",
            "srv3-title": "العلاجات التجميلية غير الجراحية",
            "srv3-desc": "تحديد الوجه غير الجراحي، شد الجلد، وإجراءات مكافحة الشيخوخة المتقدمة بأقل وقت للتعافي.",
            "srv4-title": "حقن الفيلر الفاخرة",
            "srv4-desc": "أعيدي الحجم وتحديد الوجنتين وامتلاء الشفاه مع الفيلر المعتمد والمظهر الطبيعي.",
            "srv5-title": "حقن البوتوكس الدقيقة",
            "srv5-desc": "تنعيم الخطوط الدقيقة وتجنب التجاعيد للحصول على مظهر شاب ومشرق بحقن دقيقة.",
            "why-subtitle": "لماذا يختار النخبة مركز ديرمادنت",
            "why-title": "ريادة في التميز الطبي",
            "why-desc": "نمثل أعلى معايير العناية بالبشرة والجمال الطبي في الشارقة، جامعين بين التكنولوجيا والراحة المطلقة.",
            "f1-num": "٠١",
            "f1-title": "أخصائيون معتمدون",
            "f1-desc": "يتكون فريقنا من أطباء وجراحين ذوي خبرة عالية ومؤهلات دولية ملتزمين تمامًا بسلامتك وصحتك.",
            "f2-num": "٠٢",
            "f2-title": "تكنولوجيا متطورة",
            "f2-desc": "نستخدم أحدث الأجهزة الطبية التجميلية لضمان نتائج مثالية وآمنة تماماً في المنطقة.",
            "f3-num": "٠٣",
            "f3-title": "ضيافة فائقة للمريض",
            "f3-desc": "موقعنا الاستراتيجي في شارع الشيخ زايد يوفر لك أقصى درجات الخصوصية والراحة الطبية.",
            "doc-subtitle": "النخبة الطبية لدينا",
            "doc-title": "تعرف على أطبائنا وأخصائيينا المعتمدين",
            "doc1-name": "د. سارة المنصوري",
            "doc1-spec": "كبير أخصائيي الجلدية",
            "doc1-cred": "دكتوراه في الطب - معتمدة في الجلدية التجميلية",
            "doc2-name": "د. ألكسندر ستيرلينغ",
            "doc2-spec": "أخصائي التجميل والليزر",
            "doc2-cred": "عضو الأكاديمية الأمريكية لأمراض الجلدية",
            "doc3-name": "د. ياسمين فاروق",
            "doc3-spec": "أخصائية تجميل الأسنان",
            "doc3-cred": "دكتوراه في طب الأسنان، ماجستير ابتسامة هوليوود",
            "test-subtitle": "آراء مرضانا وعملائنا",
            "test-title": "قصص الرعاية والجمال والأمان",
            "t1-quote": "\"أفضل علاج جلدي حصلت عليه في الشارقة على الإطلاق. الفريق الطبي محترف جداً والنتائج طبيعية وخيالية.\"",
            "t1-author": "مريم القاسمي",
            "t1-loc": "الشارقة، الإمارات",
            "t2-quote": "\"بيئة نظيفة، مهنية وودودة للغاية. استشارات البوتوكس والفيلر كانت مفصلة جداً وأعطتني ثقة تامة بالنتائج.\"",
            "t2-author": "حمد المرزوقي",
            "t2-loc": "الشارقة، الإمارات",
            "modal-title": "طلب استشارة ذات أولوية",
            "modal-desc": "املأ بياناتك أدناه وسيتواصل معك منسقنا الطبي خلال ١٥ دقيقة لتأكيد موعدك المفضل.",
            "footer-nav-title": "الروابط الرئيسية",
            "footer-dept-title": "الأقسام والخدمات",
            "footer-contact-title": "العنوان والاتصال",
            "footer-address": "9C27+PP3 - شارع الشيخ زايد - دسمان - حلوان - الشارقة - الإمارات العربية المتحدة",
            "footer-phone": "+٩٧١ ٦ ٥٦٦ ٤٤٩٩",
            "footer-hours": "يومياً: ١١:٠٠ صباحاً - ٨:٠٠ مساءً"
        }
    };

    const langSwitcher = document.getElementById('langSwitcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('click', () => {
            const currentLang = document.documentElement.getAttribute('lang') || 'en';
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            
            // Toggle Document attributes for language and text direction
            document.documentElement.setAttribute('lang', newLang);
            if (newLang === 'ar') {
                document.documentElement.setAttribute('dir', 'rtl');
                langSwitcher.innerHTML = '🌐 EN';
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
                langSwitcher.innerHTML = '🌐 AR';
            }

            // Translate all elements with the 'data-i18n' attribute
            document.querySelectorAll('[data-i18n]').forEach(element => {
                const key = element.getAttribute('data-i18n');
                if (translations[newLang][key]) {
                    // Handle elements with inner HTML tags inside (like <span> in title)
                    if (translations[newLang][key].includes('<span')) {
                        element.innerHTML = translations[newLang][key];
                    } else {
                        element.textContent = translations[newLang][key];
                    }
                }
            });

            // Translate place holders and dropdown values in forms
            document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
                const key = element.getAttribute('data-i18n-placeholder');
                if (translations[newLang][key]) {
                    element.setAttribute('placeholder', translations[newLang][key]);
                }
            });

            // Adjust layout alignments and specific properties dynamically if needed
            updateSlider();
        });
    }

    // --- VIP BOOKING SUBMITTED (Visual WOW popups) ---
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentLang = document.documentElement.getAttribute('lang') || 'en';
            const successMsg = currentLang === 'en' 
                ? "Thank you! Our Luxury Concierge will contact you within 15 minutes to finalize your priority appointment." 
                : "شكرًا لك! سيتصل بك منسق كبار الشخصيات لدينا خلال 15 دقيقة لتأكيد موعدك ذي الأولوية.";
            
            alert(successMsg);
            if (modal) modal.classList.remove('active');
            form.reset();
        });
    });
});
