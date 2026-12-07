// ============================================
// ALIANZAS PAGE - MODALES
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalEmpresa');
    const modalCollage = document.getElementById('modalCollage');
    const modalCollageImages = modalCollage.querySelectorAll('img');
    const modalImagen = document.getElementById('modalImagen');
    const modalTipo = document.getElementById('modalTipo');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalTexto = document.getElementById('modalTexto');
    const modalClose = document.querySelector('.modal-close');
    const modalButtons = document.querySelectorAll('.abrir-modal');

    modalButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const collageImages = (button.dataset.collage || '').split('|').filter(Boolean);
            modalCollageImages.forEach((image, index) => {
                image.src = collageImages[index] || '';
                image.hidden = !collageImages[index];
            });
            modalCollage.hidden = collageImages.length === 0;
            modalImagen.src = button.dataset.imagen || '';
            modalImagen.alt = button.dataset.imagen ? 'María Virginia Evilla Lacouture' : '';
            modalImagen.hidden = !button.dataset.imagen;
            modalTipo.textContent = button.dataset.tipo;
            modalTitulo.textContent = button.dataset.titulo;
            modalTexto.innerHTML = button.dataset.texto;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
        }
    });

    const botonContacto = document.getElementById('contactar');
    if (botonContacto) {
        botonContacto.addEventListener('click', () => {
            window.location.href = 'index.html#contacto';
        });
    }
});
