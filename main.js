/* ==========================================================================
   MARKETING SETU 365 - UNIVERSAL WHATSAPP LEAD FORWARDER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WA_NUMBER = '919205770757';

  // Mobile Navigation Drawer Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const body = document.body;

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      body.classList.toggle('no-scroll');

      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.className = 'fas fa-xmark';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    const allNavLinks = navLinks.querySelectorAll('a');
    allNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        body.classList.remove('no-scroll');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.className = 'fas fa-bars';
        }
      });
    });
  }

  // Active Page Link Highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-links a');

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // 1. Contact Page Full Inquiry Form Handler
  const contactForm = document.getElementById('agencyContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const inputs = contactForm.querySelectorAll('.form-input, .form-select, .form-textarea');
      const name = inputs[0] ? inputs[0].value.trim() : '';
      const email = inputs[1] ? inputs[1].value.trim() : '';
      const phone = inputs[2] ? inputs[2].value.trim() : '';
      const service = inputs[3] ? inputs[3].options[inputs[3].selectedIndex].text : '';
      const budget = inputs[4] ? inputs[4].options[inputs[4].selectedIndex].text : '';
      const message = inputs[5] ? inputs[5].value.trim() : 'N/A';

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
      submitBtn.disabled = true;

      const leadText = `*🔥 NEW WEBSITE STRATEGY LEAD!*%0A%0A` +
                       `*👤 Name:* ${encodeURIComponent(name)}%0A` +
                       `*✉️ Email:* ${encodeURIComponent(email)}%0A` +
                       `*📞 Phone:* ${encodeURIComponent(phone)}%0A` +
                       `*🎯 Service:* ${encodeURIComponent(service)}%0A` +
                       `*💰 Budget:* ${encodeURIComponent(budget)}%0A` +
                       `*📝 Details:* ${encodeURIComponent(message)}`;

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${leadText}`;

      setTimeout(() => {
        alert('Thank you! Redirecting to WhatsApp to send your inquiry directly to our team (+91 9205770757)!');
        window.open(waUrl, '_blank');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 800);
    });
  }

  // 2. Quick Callback Forms (Index, Services, About CTA banners)
  const quickLeadForms = document.querySelectorAll('.quick-lead-form');
  quickLeadForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const inputs = form.querySelectorAll('.form-input');
      const name = inputs[0] ? inputs[0].value.trim() : '';
      const phone = inputs[1] ? inputs[1].value.trim() : '';

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      const leadText = `*📞 QUICK CALLBACK REQUEST!*%0A%0A` +
                       `*👤 Name:* ${encodeURIComponent(name)}%0A` +
                       `*📞 Phone/WhatsApp:* ${encodeURIComponent(phone)}%0A` +
                       `*🌐 Page:* ${encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html')}`;

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${leadText}`;

      setTimeout(() => {
        alert('Thank you! Opening WhatsApp to send your callback request to (+91 9205770757)!');
        window.open(waUrl, '_blank');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 800);
    });
  });

  // 3. Blog Newsletter Subscribe Form Handler
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('subscriberEmail');
      const email = emailInput ? emailInput.value.trim() : '';

      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
      submitBtn.disabled = true;

      const leadText = `*📩 NEW BLOG NEWSLETTER SUBSCRIBER!*%0A%0A` +
                       `*✉️ Subscriber Email:* ${encodeURIComponent(email)}`;

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${leadText}`;

      setTimeout(() => {
        alert('Thank you for subscribing! Opening WhatsApp to send your subscription request to (+91 9205770757)!');
        window.open(waUrl, '_blank');
        newsletterForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 800);
    });
  }

  // Blog Category Filter Handler
  const filterBtns = document.querySelectorAll('.filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  if (filterBtns.length > 0 && blogCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');

        blogCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});
