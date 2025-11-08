/* script.js — mobile toggle, smooth offset scroll, form validation/send (placeholder) */

document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('primary-navigation');

  navToggle.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true' || false;
    this.setAttribute('aria-expanded', !expanded);
    navList.classList.toggle('open');
  });

  // Close nav when clicking a link (mobile)
  document.querySelectorAll('.nav-list a').forEach(a =>{
    a.addEventListener('click', ()=>{
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Smooth scroll with offset for fixed header
  const header = document.querySelector('.site-header');
  const headerHeight = header.offsetHeight;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const targetId = this.getAttribute('href');
      if(targetId.length > 1){
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if(targetEl){
          const topPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12;
          window.scrollTo({top: topPos, behavior: 'smooth'});
        }
      }
    });
  });

  // Basic form validation and sending placeholder
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', function(e){
    // If action is still placeholder, prevent default and show message
    const action = form.getAttribute('action') || '';
    if(action.includes('REMPLACER') || action.trim() === ''){
      e.preventDefault();
      // Basic validation
      const prenom = document.getElementById('prenom').value.trim();
      const nom = document.getElementById('nom').value.trim();
      const tel = document.getElementById('telephone').value.trim();
      if(!prenom || !nom || !tel){
        alert('Veuillez renseigner votre prénom, nom et téléphone.');
        return;
      }
      // Fallback: open mailto with prefilled data
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value;
      const subject = encodeURIComponent('Demande de devis - ' + prenom + ' ' + nom);
      const body = encodeURIComponent('Service demandé: ' + service + '\nTéléphone: ' + tel + '\n\nMessage:\n' + message);
      window.location.href = 'mailto:armelstakis@gmail.com?subject=' + subject + '&body=' + body;
    } else {
      // If action is real (Formspree etc.), allow submit or optionally send via fetch
      // Example (commented):
      // e.preventDefault();
      // fetch(action, {method:'POST', body: new FormData(form)}).then(...)
    }
  });

});