const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const stepPills = document.querySelectorAll('.step-pill');
const stepPanels = document.querySelectorAll('.form-step');
const prevBtn = document.querySelector('[data-action="prev"]');
const nextBtn = document.querySelector('[data-action="next"]');
const submitBtn = document.querySelector('[data-action="submit"]');
const statusBox = document.querySelector('.status-box');

let activeStep = 0;

function renderStep(index) {
  if (!stepPills.length || !stepPanels.length) return;

  stepPills.forEach((pill, idx) => {
    pill.classList.toggle('active', idx === index);
  });

  stepPanels.forEach((panel, idx) => {
    panel.classList.toggle('active', idx === index);
  });

  if (prevBtn) {
    prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
  }

  const isLastStep = index === stepPanels.length - 1;

  if (nextBtn) {
    nextBtn.style.display = isLastStep ? 'none' : 'inline-flex';
  }

  if (submitBtn) {
    submitBtn.style.display = isLastStep ? 'inline-flex' : 'none';
  }
}

if (stepPills.length && stepPanels.length) {
  renderStep(activeStep);

  nextBtn?.addEventListener('click', () => {
    if (activeStep < stepPanels.length - 1) {
      activeStep += 1;
      renderStep(activeStep);
    }
  });

  prevBtn?.addEventListener('click', () => {
    if (activeStep > 0) {
      activeStep -= 1;
      renderStep(activeStep);
    }
  });

  submitBtn?.addEventListener('click', (event) => {
    event.preventDefault();
    if (statusBox) {
      statusBox.textContent = 'Reservation request sent successfully. Our travel specialist will contact you within 24 hours.';
      statusBox.classList.add('show');
    }
  });
}
