const modal = document.getElementById('figmaModal');
const modalTitle = document.getElementById('modalTitle');
const figmaFrame = document.getElementById('figmaFrame');
const closeModalBtn = document.getElementById('closeModal');

document.querySelectorAll('.open-embed').forEach((button) => {
  button.addEventListener('click', () => {
    const title = button.getAttribute('data-title');
    const url = button.getAttribute('data-url');

    modalTitle.textContent = title;
    figmaFrame.src = url;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeFigmaModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  figmaFrame.src = '';
}

closeModalBtn.addEventListener('click', closeFigmaModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeFigmaModal();
  }
});

