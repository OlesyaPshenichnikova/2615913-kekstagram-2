import { DESCRIPTIONS, MAX_AVATAR, MAX_COMMENTS, MAX_COMMENTS_ID, MESSAGES, MIN_AVATAR, MIN_COMMENTS, MIN_COMMENTS_ID, NAMES } from './constants.js';
import { getRandomInteger } from './utils.js';

const getComment = () => {
  return {
    id: getRandomInteger(MIN_COMMENTS_ID, MAX_COMMENTS_ID),
    avatar: 'img/avatar-' + getRandomInteger(MIN_AVATAR, MAX_AVATAR) + '.svg',
    message: MESSAGES[getRandomInteger(0, MESSAGES.length - 1)],
    name: NAMES[getRandomInteger(0, NAMES.length - 1)],
  }
};

const getComments = () => {
  const comments = [];
  const commentsCount = getRandomInteger(MIN_COMMENTS, MAX_COMMENTS);
  for (let k = 1; k <= commentsCount; k++) {
    comments.push(getComment());
  }
  return comments;
};

const getPhoto = (index) => {
  return ({
    id: index,
    url: 'photos/' + index + '.jpg',
    description: DESCRIPTIONS[getRandomInteger(0, DESCRIPTIONS.length - 1)],
    likes: getRandomInteger(15, 200),
    comments: getComments(),
  })
};

export const getPhotos = () => {
  const photos = [];
  for (let i = 1; i <= 25; i++) {
    photos.push(getPhoto(i));
  }
  return photos;
};

