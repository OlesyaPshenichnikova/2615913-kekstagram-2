import { isValid, resetValidation } from './validation.js';
const formElement = document.querySelector('#upload-select-image');
const inputFileElement = document.querySelector('#upload-file');
const modalElement = document.querySelector('.img-upload__overlay');
const closeButtonElement = modalElement.querySelector('.img-upload__cancel');
const bodyElement = document.body;

const showModal = (isVisible = true) => {
  if (isVisible) {
    modalElement.classList.remove('hidden');
    bodyElement.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);
    return;
  }

  modalElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);

  resetValidation();
}


inputFileElement.addEventListener('change', () => {
  showModal();
});

closeButtonElement.addEventListener('click', () => {
  showModal(false);
});

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    showModal(false);

  }
}

formElement.addEventListener('submit', (evt) => {
  if (!isValid()) {
    evt.preventDefault();
  }
})
