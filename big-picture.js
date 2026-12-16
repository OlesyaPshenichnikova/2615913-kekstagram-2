const COMMENTS_STEP = 5;

const modalElement = document.querySelector('.big-picture');
const closeButtonElement = modalElement.querySelector('#picture-cancel');
const previewElement = modalElement.querySelector('.big-picture__img img');
const descriptionElement = modalElement.querySelector('.social__caption');
const likesElement = modalElement.querySelector('.likes-count');
const commentTemplate = modalElement.querySelector('.social__comment');
const commentsListElement = modalElement.querySelector('.social__comments');
const totalCommentsElement = modalElement.querySelector('.social__comment-total-count');
const commentsLoaderElement = modalElement.querySelector('.comments-loader');
const renderedCommentsElement = modalElement.querySelector('.social__comment-shown-count');
const bodyElement = document.body;

let localComments;
let renderedComments = 0;

const showModal = (isVisible = true) => {
  if (isVisible) {
    modalElement.classList.remove('hidden');
    bodyElement.classList.add('modal-open');
    return;
  }

  modalElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

const renderStatistic = () => {
  renderedCommentsElement.textContent = renderedComments;
};

const renderLoader = () => {
  if (localComments.length) {
    commentsLoaderElement.classList.remove('hidden');
  } else {
    commentsLoaderElement.classList.add('hidden');
  }
}

const renderComments = () => {
  const fragment = document.createDocumentFragment();

  localComments.splice(0, COMMENTS_STEP).forEach((item) => {
    const newComment = commentTemplate.cloneNode(true);
    const avatar = newComment.querySelector('.social__picture');
    avatar.src = item.avatar;
    avatar.alt = item.name;
    newComment.querySelector('.social__text').textContent = item.message;
    fragment.append(newComment);

    renderedComments++;
  });
  commentsListElement.append(fragment);

  renderStatistic();
  renderLoader();

};

const renderModal = (photo) => {
  previewElement.src = photo.url;
  descriptionElement.textContent = photo.description;
  likesElement.textContent = photo.likes;
  commentsListElement.innerHTML = '';

  renderComments();
}

export const openModal = (photo) => {
  console.log(photo);

  localComments = [...photo.comments];
  totalCommentsElement.textContent = localComments.length;
  renderedComments = 0;

  showModal();
  renderModal(photo);

  document.addEventListener('keydown', onDocumentKeydown)
};

closeButtonElement.addEventListener('click', (evt) => {
  evt.preventDefault();
  showModal(false);
});

commentsLoaderElement.addEventListener('click', () => {
  renderComments();
});

function onDocumentKeydown(evt) {
  console.log(evt.key)
  if(evt.key === 'Escape'){
    showModal(false);
    
  }
}