import { openModal } from './big-picture.js';

const cardTemplate = document
  .querySelector('#picture')
  .content
  .querySelector('.picture');
const containerElement = document.querySelector('.pictures');

export const renderCards = (pictures) => {
  console.log(pictures);

  const fragment = document.createDocumentFragment();

  pictures.forEach((item) => {
    const newCardElement = cardTemplate.cloneNode(true);

    const imageElement = newCardElement.querySelector('.picture__img');
    imageElement.src = item.url;
    imageElement.alt = item.description;

    newCardElement.querySelector('.picture__comments').textContent = item.comments.length;
    newCardElement.querySelector('.picture__likes').textContent = item.likes;

    newCardElement.addEventListener('click', ()=>{
      openModal(item);
    });

    fragment.append(newCardElement);

  });

  containerElement.append(fragment);

};