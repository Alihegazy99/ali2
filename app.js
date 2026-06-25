document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. شريط التنقل وتأثير التمرير والقائمة للجوال
    // ==========================================
    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navLinksList = document.querySelectorAll('.nav-links a');

    // تغيير خلفية الهيدر عند التمرير
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // فتح وإغلاق قائمة الجوال
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // إغلاق قائمة الجوال عند الضغط على أي رابط
    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });


    // ==========================================
    // 2. الحاسبة التفاعلية لأسعار نقل العفش
    // ==========================================
    const calcSize = document.getElementById('calc-size');
    const calcDist = document.getElementById('calc-dist');
    const calcFloor = document.getElementById('calc-floor');
    const floorValue = document.getElementById('floor-value');
    const calcPriceText = document.getElementById('calc-price');
    const btnCalcWhatsapp = document.getElementById('btn-calc-whatsapp');

    // نصوص توضيحية لنوع الطابق/المصعد بناء على قيمة الـ range
    const floorTexts = {
        '1': 'طابق أرضي (سهل التحميل)',
        '2': 'طابق متكرر (مع وجود مصعد)',
        '3': 'طابق مرتفع (بدون مصعد / درج)'
    };

    function calculateEstimate() {
        const size = calcSize.value;
        const dist = calcDist.value;
        const floor = calcFloor.value;

        // تحديث نص قيمة الطابق في الواجهة
        floorValue.textContent = floorTexts[floor];

        // أسعار الأساس بناء على الحجم (نطاق سعر أدنى وأقصى)
        let baseMin = 300;
        let baseMax = 400;

        switch (size) {
            case 'small':
                baseMin = 250;
                baseMax = 350;
                break;
            case 'medium':
                baseMin = 400;
                baseMax = 550;
                break;
            case 'large':
                baseMin = 650;
                baseMax = 850;
                break;
            case 'villa':
                baseMin = 1300;
                baseMax = 1800;
                break;
        }

        // إضافات المسافة
        let distAdd = 0;
        switch (dist) {
            case 'close':
                distAdd = 0;
                break;
            case 'mid':
                distAdd = 150;
                break;
            case 'far':
                distAdd = 300;
                break;
        }

        // إضافات الطابق والمصعد
        let floorAdd = 0;
        if (floor === '2') {
            floorAdd = 50; // مصعد
        } else if (floor === '3') {
            // طابق مرتفع بدون مصعد (يتطلب جهد عمالة أكبر)
            if (size === 'small') floorAdd = 150;
            else if (size === 'medium') floorAdd = 250;
            else if (size === 'large') floorAdd = 400;
            else if (size === 'villa') floorAdd = 600;
        }

        const finalMin = baseMin + distAdd + floorAdd;
        const finalMax = baseMax + distAdd + floorAdd;

        // عرض النطاق السعري في الواجهة
        calcPriceText.innerHTML = `<span>ريال</span> ${finalMin} - ${finalMax}`;
    }

    // استدعاء دالة الحساب عند تغيير أي من المدخلات
    calcSize.addEventListener('change', calculateEstimate);
    calcDist.addEventListener('change', calculateEstimate);
    calcFloor.addEventListener('input', calculateEstimate);

    // حساب مبدئي عند تحميل الصفحة
    calculateEstimate();

    // إرسال تفاصيل الحاسبة للواتساب عند النقر على الزر
    btnCalcWhatsapp.addEventListener('click', () => {
        const sizeText = calcSize.options[calcSize.selectedIndex].text;
        const distText = calcDist.options[calcDist.selectedIndex].text;
        const floorText = floorTexts[calcFloor.value];
        const estimatedPrice = calcPriceText.textContent.replace('ريال', '').trim();

        const messageText = `مرحباً شركة الفرسان لنقل العفش، قمت بحساب تكلفة نقل تقريبية عبر موقعكم وأود الحجز:
- حجم الأثاث: ${sizeText}
- مسافة النقل: ${distText}
- حالة الطابق: ${floorText}
- السعر التقريبي المقدر: ${estimatedPrice} ريال سعودي.
يرجى التواصل معي لتأكيد الحجز وتحديد موعد المعاينة.`;

        const encodedMessage = encodeURIComponent(messageText);
        const whatsappUrl = `https://wa.me/966500000000?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    });


    // ==========================================
    // 3. سلايدر آراء العملاء (Testimonials Slider)
    // ==========================================
    const testimonialTrack = document.getElementById('testimonial-track');
    const dots = document.querySelectorAll('.slider-dot');
    let currentIndex = 0;
    let autoSlideInterval;

    function showSlide(index) {
        currentIndex = index;
        const percentage = -index * 100;
        testimonialTrack.style.transform = `translateX(${percentage}%)`;
        
        // تحديث حالة النقط النشطة
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetAutoSlide();
        });
    });

    function nextSlide() {
        const nextIndex = (currentIndex + 1) % dots.length;
        showSlide(nextIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000); // تغيير السلايد كل 5 ثواني
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // بدء العرض التلقائي
    if (dots.length > 0) {
        startAutoSlide();
    }


    // ==========================================
    // 4. أكورديون الأسئلة الشائعة (FAQ Accordion)
    // ==========================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // إغلاق أي سؤال مفتوح آخر
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // فتح أو إغلاق السؤال الحالي
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });


    // ==========================================
    // 5. إرسال نموذج التواصل إلى واتساب مباشرة
    // ==========================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value;
            const tel = document.getElementById('contact-tel').value;
            const serviceSelect = document.getElementById('contact-service');
            const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
            const message = document.getElementById('contact-message').value;

            const messageText = `طلب اتصال وحجز خدمة نقل عفش جديدة:
- الاسم الكريم: ${name}
- رقم الجوال: ${tel}
- نوع الخدمة المطلوبة: ${serviceText}
- تفاصيل إضافية: ${message || 'لا توجد تفاصيل إضافية'}`;

            const encodedMessage = encodeURIComponent(messageText);
            const whatsappUrl = `https://wa.me/966500000000?text=${encodedMessage}`;
            
            // فتح واتساب في نافذة جديدة
            window.open(whatsappUrl, '_blank');
            
            // إعادة ضبط النموذج
            contactForm.reset();
        });
    }

});
