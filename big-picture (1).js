const modalElement = document.querySelector('.big-picture');
const closeButtonElement = modalElement.querySelector('#picture-cancel');
const previewElement = modalElement.querySelector('.big-picture__img img');
const descriptionElement = modalElement.querySelector('.social__caption');
const likesElement = modalElement.querySelector('.likes-count');
const commentTemplate = modalElement.querySelector('.social__comment');
const commentsListElement = modalElement.querySelector('.social__comments');
const totalCommentsElement = modalElement.querySelector('.social__comment-total-count');

const showModal = () => {
    modalElement.classList.remove('hidden');
}

const closeModal = () => {
    modalElement.classList.add('hidden');
}

const renderComments = (comments) => {
    const fragment = document.createDocumentFragment();

    comments.forEach((item) => {
        const newComment = commentTemplate.cloneNode(true);
        const avatar = newComment.querySelector('.social__picture');
        avatar.src = item.avatar;
        avatar.alt = item.name;
        newComment.querySelector('.social__text').textContent = item.message;
        fragment.append(newComment);
    });
    commentsListElement.append(fragment);

    totalCommentsElement.textContent = comments.length;
};

const renderModal = (photo) => {
    previewElement.src = photo.url;
    descriptionElement.textContent = photo.description;
    likesElement.textContent = photo.likes;
    commentsListElement.innerHTML = '';


    renderComments(photo.comments);
}

export const openModal = (photo) => {
    console.log(photo);

    showModal();
    renderModal(photo);
};

closeButtonElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    closeModal();
})