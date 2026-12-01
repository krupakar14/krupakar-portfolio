document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. DYNAMIC FOOTER YEAR
     ========================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================
     2. MOBILE HAMBURGER MENU TOGGLE
     ========================================= */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMenu(forceClose = false) {
    const isOpen = forceClose ? false : !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => toggleMenu());

    // Close menu when a navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        toggleMenu(true);
      }
    });
  }

  /* =========================================
     3. NAVBAR SCROLL EFFECT & ACTIVE SCROLLSPY
     ========================================= */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');

  function updateScrollState() {
    const scrollY = window.scrollY;

    // Compact navbar background on scroll
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    // Active Scrollspy
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Highlight bottom section when scrolled to the very bottom
    if (window.innerHeight + scrollY >= document.body.offsetHeight - 20) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) currentSectionId = lastSection.getAttribute('id');
    }

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  /* =========================================
     4. INTERACTIVE 3D MOUSE-TILT HOVER EFFECT
     ========================================= */
  const tiltCards = document.querySelectorAll('.tilt-card');
  const MAX_TILT = 8; // degrees

  tiltCards.forEach((card) => {
    const glare = card.querySelector('.tilt-glare');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -MAX_TILT;
      const rotateY = ((x - centerX) / centerX) * MAX_TILT;

      card.style.transition = 'transform 0.08s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

      if (glare) {
        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(244, 196, 48, 0.18), rgba(255, 255, 255, 0.04) 45%, transparent 72%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.3s ease, box-shadow 0.3s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

      if (glare) {
        glare.style.opacity = '0';
      }
    });
  });

  /* =========================================
     5. CONTACT FORM VALIDATION
     ========================================= */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter your name.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter your email address.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val.trim())) return 'Please enter a valid email address.';
        return '';
      },
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subject-error'),
      validate: (val) => {
        if (!val.trim()) return 'Please enter a subject.';
        if (val.trim().length < 3) return 'Subject must be at least 3 characters.';
        return '';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (val) => {
        if (!val.trim()) return 'Please write a message.';
        if (val.trim().length < 10) return 'Message should be at least 10 characters long.';
        return '';
      },
    },
  };

  function validateField(key) {
    const field = fields[key];
    const errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.input.classList.toggle('invalid', Boolean(errorMessage));
    return !errorMessage;
  }

  // Real-time validation on blur and input
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    field.input.addEventListener('blur', () => validateField(key));
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('invalid')) {
        validateField(key);
      }
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      const isFormValid = Object.keys(fields)
        .map((key) => validateField(key))
        .every(Boolean);

      if (!isFormValid) {
        formStatus.textContent = 'Please fix the highlighted fields above before submitting.';
        formStatus.classList.add('error');
        return;
      }

      // Simulated successful submission
      const senderName = fields.name.input.value.trim();
      formStatus.textContent = `Thank you, ${senderName}! Your message has been validated and sent to Krupakar S.`;
      formStatus.classList.add('success');
      contactForm.reset();
    });
  }
});