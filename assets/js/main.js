document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
    });
  }

  // Filtre du catalogue de formations
  const filterButtons = document.querySelectorAll('.filter-btn');
  const moduleCards = document.querySelectorAll('[data-category]');
  if (filterButtons.length && moduleCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        moduleCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Formulaire de contact (envoi mailto pré-rempli)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nom = document.getElementById('nom').value.trim();
      const structure = document.getElementById('structure').value.trim();
      const email = document.getElementById('email').value.trim();
      const prestation = document.getElementById('prestation').value;
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent(`[PréVieDom] Demande : ${prestation} — ${nom}`);
      const body = encodeURIComponent(
        `Nom / Prénom : ${nom}
` +
        `Structure / Profil : ${structure || 'Particulier'}
` +
        `E-mail : ${email}
` +
        `Prestation souhaitée : ${prestation}

` +
        `Message :
${message}`
      );
      window.location.href = `mailto:bidoucorentin@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
