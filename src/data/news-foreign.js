// Noticias en otros idiomas: un archivo por idioma (news-<idioma>.js).
import { newsEn } from './news-en.js';
import { newsDe } from './news-de.js';
import { newsFr } from './news-fr.js';
import { newsIt } from './news-it.js';
export const foreign = [...newsEn, ...newsDe, ...newsFr, ...newsIt];
