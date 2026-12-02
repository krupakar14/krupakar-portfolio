document.addEventListener('DOMContentLoaded', () => {
  const OWNER_EMAIL = 'krupakarsundaram14@gmail.com';

  /* =========================================
     1. DYNAMIC FOOTER YEAR
     ========================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =========================================
     2. RELIABLE SMOOTH SCROLL FOR ALL ANCHORS
     ========================================= */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* =========================================
     3. SCROLL REVEAL & SKILL BAR ANIMATION
     ========================================= */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('in-view');

            // Animate skill progress bars inside revealed card
            const skillFill = entry.target.querySelector('.skill-bar span');
            if (skillFill && skillFill.dataset.width) {
              skillFill.style.width = skillFill.dataset.width;
            }
          }, index * 65);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* =========================================
     4. SCROLLSPY (SIDE DOTS + TOP PILLS)
     ========================================= */
  const sideDots = document.querySelectorAll('.side-dot');
  const pillLinks = document.querySelectorAll('.pill-link');
  const sections = document.querySelectorAll('section[id]');

  function updateScrollspy() {
    const scrollY = window.scrollY;
    let currentSectionId = 'home';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 180;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (window.innerHeight + scrollY >= document.body.offsetHeight - 25) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) currentSectionId = lastSection.getAttribute('id');
    }

    sideDots.forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('href') === `#${currentSectionId}`);
    });

    pillLinks.forEach((pill) => {
      pill.classList.toggle('active', pill.getAttribute('href') === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', updateScrollspy, { passive: true });
  updateScrollspy();

  /* =========================================
     5. INTERACTIVE 3D MOUSE-TILT EFFECT
     ========================================= */
  const tiltCards = document.querySelectorAll('.tilt-card');
  const MAX_TILT = 8;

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

      card.style.transition =
        'transform 0.08s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

      if (glare) {
        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(125, 211, 252, 0.25), rgba(255, 255, 255, 0.05) 45%, transparent 72%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition =
        'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.3s ease, box-shadow 0.3s ease';
      card.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

      if (glare) {
        glare.style.opacity = '0';
      }
    });
  });

  /* =========================================
     6. DIRECT GMAIL CONTACT FORM VALIDATION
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
        formStatus.textContent = 'Please fix the highlighted fields above before sending.';
        formStatus.classList.add('error');
        return;
      }

      const senderName = fields.name.input.value.trim();
      const senderEmail = fields.email.input.value.trim();
      const subjectText = fields.subject.input.value.trim();
      const messageBody = fields.message.input.value.trim();

      const fullSubject = `[Portfolio Contact] ${subjectText}`;
      const fullBody = `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageBody}`;

      const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        OWNER_EMAIL
      )}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;

      const popup = window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(
          fullSubject
        )}&body=${encodeURIComponent(fullBody)}`;
      }

      formStatus.textContent = `Opening Gmail compose window to ${OWNER_EMAIL}...`;
      formStatus.classList.add('success');
      contactForm.reset();
    });
  }
});
