const MAX_DESCRIPTION = 140;
const HASHTAG_FORMULA = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;

const formElement = document.querySelector('#upload-select-image');
const descriptionElement = formElement.querySelector('.text__description');
const hashtagsElement = formElement.querySelector('.text__hashtags');

const validation = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const checkDescription = (value) => value.length <= MAX_DESCRIPTION;

const getHashtags = (value) => value
  .toLowerCase()
  .split(' ')
  .filter((item) => item.length);

const checkHashtag = (value) => {
  if(!value.trim().length){
    return true;
  }
  const hashtags = getHashtags(value);
  return hashtags.every((item) => HASHTAG_FORMULA.test(item));
};

const checkHashtagsCount = (value) => {
  if(!value.trim().length){
    return true;
  }
   const hashtags = getHashtags(value);

   return hashtags.length <= MAX_HASHTAGS;
};

const checkUnique = (value) => {
  if(!value.trim().length){
    return true;
  }
  const hashtags = getHashtags(value);
  const uniques = [...new Set(hashtags)];
  return hashtags.length === uniques.length;
};

validation.addValidator(
  descriptionElement,
  checkDescription,
  `Длина описания не должна превышать ${MAX_DESCRIPTION} символов`
);

validation.addValidator(
  hashtagsElement,
  checkHashtag,
  'Хэштег должен начинаться # , после решётки буквы и числа (максимально 19, минимально 1)'
);

validation.addValidator(
  hashtagsElement,
  checkHashtagsCount,
  `Количество хештегов не должно превышать ${MAX_HASHTAGS}`
);

validation.addValidator(
  hashtagsElement,
  checkUnique,
  'Хештеги не должны повторяться'
);

export const isValid = () => validation.validate();

export const resetValidation = () => {
  validation.reset();
};