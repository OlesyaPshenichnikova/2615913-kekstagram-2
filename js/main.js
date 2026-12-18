import {getPhotos} from './mock-data.js';
import { renderCards } from './render-cards.js';
import './form.js';

const photos = getPhotos();

renderCards(photos);