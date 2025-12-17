/* script.js - interactive behaviors
   - hide preloader
   - mobile menu toggle
   - parallax slight movement
   - scroll slide-in animations
   - 3D tilt on cards
   - quickview modal
   - AJAX contact form submit to contact.php
*/

document.addEventListener('DOMContentLoaded', () => {
  // preloader
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    preloader.style.opacity = 0;
    setTimeout(() => preloader.remove(), 400);
  });

  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile menu
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.querySelector('.nav-links');
  menuBtn && menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));

  // simple parallax: move parallax layers slightly on mousemove (desktop)
  const layer1 = document.querySelector('.layer-1');
  const layer2 = document.querySelector('.layer-2');
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30; // -15..15
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    if (layer1) layer1.style.transform = `translate(${x}px, ${y}px)`;
    if (layer2) layer2.style.transform = `translate(${x * -0.6}px, ${y * -0.6}px)`;
  });

  // parallax on scroll for hero content (background video stays fixed-ish)
  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const scrolled = window.scrollY;
    hero.style.backgroundPositionY = `${scrolled * 0.1}px`;
  });

  // slide-in on scroll (IntersectionObserver)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('inview');
    });
  }, {threshold: 0.15});

  document.querySelectorAll('.slide-in').forEach(el => observer.observe(el));

  // 3D tilt effect on cards
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const tiltX = (dy / rect.height) * -10; // rotateX
      const tiltY = (dx / rect.width) * 12; // rotateY
      card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'none';
    });
  });

  // Quick view modal
  const qv = document.getElementById('quickview');
  const qvImg = document.getElementById('qv-img');
  const qvTitle = document.getElementById('qv-title');
  const qvDesc = document.getElementById('qv-desc');
  const qvClose = document.querySelector('.qv-close');

  document.querySelectorAll('.btn.view').forEach(btn => {
    btn.addEventListener('click', (ev) => {
      const card = ev.target.closest('.card');
      const title = card.querySelector('h3')?.textContent || '';
      const desc = card.querySelector('p')?.textContent || '';
      const img = btn.dataset.img || card.querySelector('img')?.src;
      qvImg.src = img;
      qvTitle.textContent = title;
      qvDesc.textContent = desc;
      qv.setAttribute('aria-hidden','false');
    });
  });
  qvClose.addEventListener('click', ()=> qv.setAttribute('aria-hidden','true'));
  qv.addEventListener('click', (e) => {
    if (e.target === qv) qv.setAttribute('aria-hidden','true');
  });

  // CONTACT FORM AJAX
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = 'Sending…';
    const formData = new FormData(contactForm);
    try {
      const resp = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      const data = await resp.json();
      if (data.success) {
        formStatus.style.color = '#8ef179';
        formStatus.textContent = data.message || 'Message sent successfully.';
        contactForm.reset();
      } else {
        formStatus.style.color = '#ffb3b3';
        formStatus.textContent = data.message || 'Failed to send — please try again.';
      }
    } catch (err) {
      formStatus.style.color = '#ffb3b3';
      formStatus.textContent = 'Network error — try again later.';
    }
    setTimeout(()=>{ formStatus.textContent=''; }, 6000);
  });


  // CONTACT FORM POPUP
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    const popup = document.getElementById("popup");
    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
        document.getElementById("contactForm").reset();
    }, 2500);
});

});
