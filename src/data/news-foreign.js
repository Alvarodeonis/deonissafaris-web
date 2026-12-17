// Noticias en otros idiomas: un archivo por idioma (news-<idioma>.js).
import { newsEn } from './news-en.js';
import { newsDe } from './news-de.js';
import { newsFr } from './news-fr.js';
import { newsIt } from './news-it.js';
import { newsPl } from './news-pl.js';
import { newsRo } from './news-ro.js';
import { newsCs } from './news-cs.js';
import { newsHu } from './news-hu.js';
import { newsPt } from './news-pt.js';
import { newsRu } from './news-ru.js';
import { newsZh } from './news-zh.js';
import { newsSw } from './news-sw.js';
export const foreign = [...newsEn, ...newsDe, ...newsFr, ...newsIt, ...newsPl, ...newsRo, ...newsCs, ...newsHu, ...newsPt, ...newsRu, ...newsZh, ...newsSw];
