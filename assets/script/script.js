// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backTop').classList.toggle('vis', window.scrollY > 300);
});

// ===== BURGER MENU =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== BACK TO TOP =====
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('shown'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.scard, .ccard, .astat, .gitem, .trust-badges span').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== PHONE INPUT =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', function() {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
  });
}

// ===== CONTACT FORM → WHATSAPP =====
const contactForm = document.getElementById('contactForm');
let lastSubmit = 0;

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const now = Date.now();
    if (now - lastSubmit < 30000) {
      alert('Please wait a moment before submitting again.');
      return;
    }
    lastSubmit = now;

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    const text = `*New Enquiry – Sakthi Computers*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Service:* ${service}\n*Message:* ${message || 'Not provided'}`;
    const url = `https://wa.me/918695514333?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');
    contactForm.reset();
  });
}

// ===== FOOTER YEAR =====
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

// ===== HANDLE BROKEN GALLERY IMAGES =====
document.querySelectorAll('.gitem img').forEach(img => {
  img.addEventListener('error', function() {
    this.parentElement.classList.add('img-placeholder');
    this.remove();
  });
});

// ===== DYNAMIC SCROLLING GALLERY =====
const scrollTrack = document.getElementById('scrollTrack');
if (scrollTrack) {
  const totalImages = 27;
  const fragment = document.createDocumentFragment();
  
  // Load images 1 to 27
  for (let i = 1; i <= totalImages; i++) {
    if (i === 13 || i === 18 || i === 26) continue; 
    const img = document.createElement('img');
    img.src = `assets/image/${i}.png`; 
    img.alt = `Sakthi Computers Store Image ${i}`;
    img.loading = "lazy";
    img.onerror = function() { this.remove(); }; // Hide if a specific number is missing
    fragment.appendChild(img);
  }
  scrollTrack.appendChild(fragment);
  // Duplicate for seamless infinite loop
  scrollTrack.innerHTML += scrollTrack.innerHTML;
}

console.log('%c⚙ Sakthi Computers', 'color:#1a56db;font-size:18px;font-weight:bold;');
console.log('%c📞 086955 14333 | Sembakkam, Chennai', 'color:#f59e0b;font-size:13px;');