const dialog = document.getElementById('dialog-id');
const openButton = document.querySelector('.button__save');
const closeButton = document.querySelector('.dialog__button-close');

if (dialog && openButton && closeButton) {
  openButton.addEventListener('click', () => {
    if (!dialog.open) {
      dialog.showModal();
    }
  });

  closeButton.addEventListener('click', () => {
    dialog.close();
  });
}
