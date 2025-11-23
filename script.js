// رسالة الترحيب التفاعلية
const welcomeModal = document.getElementById('welcomeModal');
const closeWelcomeBtn = document.getElementById('closeWelcome');

// إغلاق رسالة الترحيب
closeWelcomeBtn.addEventListener('click', () => {
    welcomeModal.classList.add('hidden');
    setTimeout(() => {
        welcomeModal.style.display = 'none';
    }, 500);
});

// إغلاق عند الضغط خارج الرسالة
welcomeModal.addEventListener('click', (e) => {
    if (e.target === welcomeModal) {
        welcomeModal.classList.add('hidden');
        setTimeout(() => {
            welcomeModal.style.display = 'none';
        }, 500);
    }
});

// شريط التنقل
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// إضافة تأثير عند التمرير
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// قائمة الهاتف المحمول
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// إغلاق القائمة عند الضغط على رابط
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// التمرير السلس للأقسام
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// تحديث الرابط النشط عند التمرير
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// تأثير ظهور العناصر عند التمرير
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// إضافة تأثير على العناصر
const animatedElements = document.querySelectorAll('.service-card, .solution-card, .threat-card, .info-card, .stat-item');

animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
});

// تأثير الجزيئات في القسم الرئيسي
const particles = document.getElementById('particles');
const particleCount = 50;

// إنشاء جزيئات متحركة
for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = `rgba(102, 126, 234, ${Math.random() * 0.5 + 0.2})`;
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
    particle.style.animationDelay = Math.random() * 5 + 's';
    particles.appendChild(particle);
}

// إضافة تأثير التحويم على بطاقات الخدمات
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// نموذج الاتصال
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // الحصول على البيانات
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    // عرض رسالة نجاح
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            text-align: center;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 10000;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            animation: slideUp 0.5s ease;
        ">
            <h3 style="margin-bottom: 10px; font-size: 24px;">✅ تم الإرسال بنجاح!</h3>
            <p style="font-size: 16px;">شكراً لتواصلكم معنا. سنرد عليكم في أقرب وقت ممكن.</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                margin-top: 15px;
                background: white;
                color: #667eea;
                border: none;
                padding: 10px 30px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: 600;
                font-family: 'Cairo', sans-serif;
            ">حسناً</button>
        </div>
    `;
    document.body.appendChild(successMessage);
    
    // إعادة تعيين النموذج
    contactForm.reset();
    
    // إزالة الرسالة بعد 5 ثوان
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
});

// تأثير الكتابة على العنوان الرئيسي
const heroTitle = document.querySelector('.hero-title');
const titleText = heroTitle.textContent;
const gradientText = heroTitle.querySelector('.gradient-text');

if (gradientText) {
    const gradientTextContent = gradientText.textContent;
    heroTitle.innerHTML = heroTitle.innerHTML.replace(
        gradientTextContent,
        `<span class="gradient-text typed-text">${gradientTextContent}</span>`
    );
}

// تأثير العد للأرقام في قسم الإحصائيات
const statNumbers = document.querySelectorAll('.stat-number');

const animateCounter = (element) => {
    const target = element.textContent;
    const isPercentage = target.includes('%');
    const isPlus = target.includes('+');
    const number = parseFloat(target.replace(/[^0-9.]/g, ''));
    
    let current = 0;
    const increment = number / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            element.textContent = 
                isPlus ? `${number}+` : 
                isPercentage ? `${number}%` : 
                number === 24 ? '24/7' : 
                number;
            clearInterval(timer);
        } else {
            element.textContent = 
                isPlus ? `${Math.floor(current)}+` : 
                isPercentage ? `${Math.floor(current)}%` : 
                Math.floor(current) === 24 ? '24/7' : 
                Math.floor(current);
        }
    }, 30);
};

// مراقبة قسم الإحصائيات
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            statNumbers.forEach(stat => {
                animateCounter(stat);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// تأثير الانعكاس على الأزرار
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        button.style.backgroundPosition = `${x}px ${y}px`;
    });
});

// تأثير الجزيئات العائمة
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) rotate(0deg);
        }
        25% {
            transform: translate(20px, -20px) rotate(90deg);
        }
        50% {
            transform: translate(-20px, 20px) rotate(180deg);
        }
        75% {
            transform: translate(20px, 20px) rotate(270deg);
        }
    }
`;
document.head.appendChild(style);

// تحسين الأداء: إزالة الجزيئات على الشاشات الصغيرة
if (window.innerWidth < 768) {
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => particle.remove());
}

// إعادة توجيه الأزرار إلى الأقسام
document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// إضافة تأثير على بطاقات التهديدات
const threatCards = document.querySelectorAll('.threat-card');

threatCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) rotate(2deg)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// تحسين الوصول: إضافة دعم لوحة المفاتيح
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !welcomeModal.classList.contains('hidden')) {
        welcomeModal.classList.add('hidden');
        setTimeout(() => {
            welcomeModal.style.display = 'none';
        }, 500);
    }
});

// تحسين الأداء: Lazy loading للصور
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('🛡️ Simply Secure IT Services - Website Loaded Successfully!');
console.log('👨‍💻 Developed by: محمد فياض المساعيد');
