const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');
const searchToggle = document.querySelector('#search-toggle');
const searchPanel = document.querySelector('#search-panel');
const searchInput = document.querySelector('#search-input');
const searchFeedback = document.querySelector('#search-feedback');
const modal = document.querySelector('#info-modal');
const modalTitle = document.querySelector('#modal-title');
const modalMessage = document.querySelector('#modal-message');
const modalClose = document.querySelector('#modal-close');
const modalOk = document.querySelector('#modal-ok');

// Menú adaptable para pantallas pequeñas.
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('mobile-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('mobile-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Mostrar u ocultar el campo de búsqueda.
searchToggle?.addEventListener('click', () => {
  const willOpen = searchPanel.hidden;
  searchPanel.hidden = !willOpen;
  searchToggle.setAttribute('aria-expanded', String(willOpen));
  if (willOpen) searchInput.focus();
});

searchInput?.addEventListener('input', () => {
  const term = searchInput.value.trim();
  searchFeedback.textContent = term
    ? `Búsqueda escrita: “${term}”. Esta demostración no consulta un catálogo real.`
    : '';
});

// Ventanas informativas para los botones principales.
function openModal(type) {
  if (type === 'signin') {
    modalTitle.textContent = 'Identifícate en Prime Video';
    modalMessage.textContent = 'Esta es una demostración académica. La autenticación real requiere una cuenta y un servicio de Prime Video.';
  } else {
    modalTitle.textContent = 'Suscríbete a Prime Video';
    modalMessage.textContent = 'Esta página es un proyecto educativo y no procesa pagos ni activa periodos de prueba reales.';
  }
  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
}

document.querySelectorAll('[data-modal]').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.modal));
});
modalClose?.addEventListener('click', closeModal);
modalOk?.addEventListener('click', closeModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
});
