/* ==========================================================================
   script.js — Love is in the Air · Sitio institucional
   - Navbar dinámico al hacer scroll
   - Reveal de elementos al hacer scroll (IntersectionObserver)
   - Marcado del link activo en la navegación
   - Filtro de categorías en productos.html
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar: agrega clase "scrolled" al hacer scroll ----
  const navbar = document.querySelector('.navbar-marca');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Reveal on scroll ----
  const revealEls = document.querySelectorAll('.reveal, .cholo-img-frame');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: si no hay soporte, mostrar todo directamente
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ---- Marca el link activo en la navegación según la página actual ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // ---- Filtro de categorías (solo existe en productos.html) ----
  const filtros = document.querySelectorAll('.filtro-productos button');
  const items = document.querySelectorAll('[data-categoria]');
  if (filtros.length && items.length) {
    filtros.forEach((btn) => {
      btn.addEventListener('click', () => {
        filtros.forEach((b) => b.classList.remove('activo'));
        btn.classList.add('activo');
        const cat = btn.dataset.filtro;
        items.forEach((item) => {
          const match = cat === 'todos' || item.dataset.categoria === cat;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  }

  // ---- Formulario de contacto: feedback simple sin backend real ----
  const form = document.querySelector('.form-contacto');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = '¡Gracias! Te vamos a responder a la brevedad. Para una respuesta más rápida, escribinos por WhatsApp.';
      }
      form.reset();
    });
  }

});
