// Component data
const components = [
  {
    id: 1,
    title: "بطاقة المنتج",
    image: "1.JPG",
    description: "بطاقات عرض منتجات احترافية مع صور عالية الجودة وأسعار واضحة وتقييمات العملاء. تتضمن أزرار سريعة للشراء مع تأثيرات مع تاثير فعال. قابلة للتخصيص بألوان وأنماط مختلفة."
  },
  {
    id: 2,
    title: "فوتر المتجر",
    image: "2.JPG",
    description: "تذييل احترافي للمتجر يحتوي على روابط مهمة ومعلومات الاتصال. يتضمن روابط وسائل التواصل الاجتماعي وخريطة الموقع. قابل للتخصيص مع دعم كامل للوضع الليلي."
  },
  {
    id: 3,
    title: "بطاقات مع تأثيرات",
    image: "3.JPG",
    description: "بطاقات تفاعلية بتأثيرات حركية جميلة عند التمرير والنقر. تدعم صور متعددة مع تأثيرات الظل والتحويل ثلاثي الأبعاد. مناسبة لعرض المنتجات والخدمات بطريقة جذابة."
  },
  {
    id: 4,
    title: "بنر أفق",
    image: "4.JPG",
    description: "بنر رئيسي عريض بخلفيات ملونة وتدرجات حديثة. يحتوي على عناوين بارزة وأزرار استدعاء للإجراء مع رسائل تسويقية قوية. متجاوب تماماً مع جميع الأجهزة."
  },
  {
    id: 5,
    title: "معرض أفق",
    image: "5.JPG",
    description: "معرض صور متجاوب مع تأثيرات جميلة وخيارات تصفح متقدمة. يدعم الصور بجودة عالية مع إمكانية التكبير والعرض بالشاشة الكاملة. يتضمن عداد الصور مع وصف لكل صورة."
  },
  {
    id: 6,
    title: "بنر مع مؤقت",
    image: "6.JPG",
    description: "بنر عروض خاص مع ساعة عد تنازلية حية تعرض الأيام والساعات والدقائق والثواني. يخلق إحساساً بالاستعجالية لتشجيع العملاء على الشراء الفوري. متجاوب بتصميم عصري."
  },
  {
    id: 7,
    title: "إحصائيات المتجر",
    image: "7.JPG",
    description: "قسم إحصائيات يعرض أرقام مهمة عن المتجر مثل عدد المنتجات وعدد العملاء وإجمالي المبيعات. يحتوي على عدادات حركية تحسب الأرقام بتأثيرات جميلة. يزيد من مصداقية المتجر."
  },
  {
    id: 8,
    title: "تعريف بالمتجر",
    image: "8.JPG",
    description: "قسم تعريفي يحكي قصة متجرك ورؤيته ورسالته مع صور احترافية. يتضمن معلومات عن الفريق والقيم الأساسية والإنجازات. يساعد على بناء ثقة العملاء."
  },
  {
    id: 9,
    title: "آراء العملاء",
    image: "9.JPG",
    description: "قسم شهادات العملاء يعرض تقييمات حقيقية من عملائك مع صورهم وأسماؤهم. يتضمن نجوم تقييم وتعليقات إيجابية توضح رضا العملاء. مزلقة تفاعلية تعرض عدة شهادات بحركة سلسة وجميلة."
  },
  {
    id: 10,
    title: "الأسئلة الشائعة",
    image: "10.JPG",
    description: "قسم أسئلة وأجوبة شامل يجيب على الاستفسارات الشائعة للعملاء. يتضمن أسئلة عن طرق الشحن وشروط الرجوع وضمانات الجودة. تصميم أكورديون تفاعلي يسهل البحث والمراجعة."
  },
  {
    id: 11,
    title: "واجهة المتجر",
    image: "11.JPG",
    description: "واجهة متجر شاملة واحترافية تجمع كل المكونات المهمة في تصميم متناسق. تتوافق مع أحدث معايير المواقع الاحترافية العالمية. متجاوبة تماماً على جميع الأجهزة وسهلة الاستخدام."
  }
];

// DOM Elements
const modal = document.getElementById('componentModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const closeBtn = document.querySelector('.close');
const themeSwitch = document.getElementById('theme-switch');

// Hide loading screen function
function hideLoadingScreen() {
  setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
      loadingScreen.style.opacity = '0';
      loadingScreen.style.visibility = 'hidden';
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 500);
    }
  }, 500); // Show loading screen for at least 500ms
}

// Countdown Timer
function startCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  
  if (!daysEl) return; // Exit if timer elements don't exist
  
  // Set end time (5 days from now)
  const endTime = new Date().getTime() + (5 * 24 * 60 * 60 * 1000);
  
  const updateTimer = () => {
    const now = new Date().getTime();
    const timeLeft = endTime - now;
    
    if (timeLeft < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  };
  
  updateTimer();
  setInterval(updateTimer, 1000);
}

// Theme switching functionality
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeSwitch.checked = savedTheme === 'dark';
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Smooth transition for theme change
  document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
  setTimeout(() => {
    document.body.style.transition = '';
  }, 300);
}

// Modal functionality
function openModal(componentId) {
  const component = components.find(comp => comp.id == componentId);
  
  if (component) {
    modalImage.src = component.image;
    modalImage.alt = component.title;
    modalTitle.textContent = component.title;
    modalDescription.textContent = component.description;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    
    // Add animation class for smoother opening
    modalContent = document.querySelector('.modal-content');
    modalContent.style.animation = 'slideIn 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)';
  }
}

function closeModal() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Re-enable scrolling
  
  // Remove animation class after closing
  modalContent = document.querySelector('.modal-content');
  modalContent.style.animation = '';
}

// Event listeners for modal
closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

// Close modal with ESC key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.style.display === 'block') {
    closeModal();
  }
});

// Theme switch event listener
themeSwitch.addEventListener('change', toggleTheme);

// Form validation
function validateForm(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  
  // Simple validation
  if (name === '') {
    alert('الرجاء إدخال الاسم');
    return false;
  }
  
  if (email === '') {
    alert('الرجاء إدخال البريد الإلكتروني');
    return false;
  }
  
  // Email validation regex for Arabic email addresses
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('الرجاء إدخال بريد إلكتروني صحيح');
    return false;
  }
  
  if (message === '') {
    alert('الرجاء إدخال الرسالة');
    return false;
  }
  
  // If all validations pass
  alert('تم إرسال رسالتك بنجاح!');
  contactForm.reset();
  return true;
}

// Purchase button functionality
function handlePurchase() {
  alert('شكرًا لاختيارك ثيم أفق! سيتم تحويلك إلى صفحة الدفع.');
  // In a real implementation, this would redirect to a payment page
  // window.location.href = '/payment';
}

// Event listener for form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', validateForm);
}

// Event listener for purchase button
const purchaseBtn = document.querySelector('.purchase-btn');
if (purchaseBtn) {
  purchaseBtn.addEventListener('click', handlePurchase);
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  startCountdown();
  
  // Lazy load sections
  const sections = document.querySelectorAll('section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  sections.forEach(section => {
    sectionObserver.observe(section);
  });
  
  // ... existing code ...
  const componentCards = document.querySelectorAll('.component-card');
  componentCards.forEach(card => {
    card.addEventListener('click', () => {
      const componentId = card.getAttribute('data-id');
      openModal(componentId);
    });
  });
  
  // Add animation to feature items when they come into view
  const featureItems = document.querySelectorAll('.feature-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });
  
  featureItems.forEach(item => {
    item.style.animationPlayState = 'paused';
    observer.observe(item);
  });
  
  // FAQ Accordion functionality - Enhanced
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', function(e) {
      e.stopPropagation();
      const faqItem = this.closest('.faq-item');
      if (!faqItem) return;
      
      const isActive = faqItem.classList.contains('active');
      
      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
        }
      });
      
      // Toggle the clicked item
      if (isActive) {
        faqItem.classList.remove('active');
      } else {
        faqItem.classList.add('active');
        // Scroll to the opened FAQ item for better UX
        setTimeout(() => {
          faqItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);
      }
    });
  });
  
  // Hide loading screen
  hideLoadingScreen();
});