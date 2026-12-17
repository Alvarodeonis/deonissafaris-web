// Rutas de la sección de noticias, por idioma. El español vive en /noticias/…;
// los demás idiomas, en /<idioma>/noticias/… y solo si ya tienen noticias.
import { sections, inSection, usedTags, sorted, newsLangs } from '../data/news.js';

const withLang = (l, params) => (l === 'es' ? params : { ...params, lang: l });
const langs = (l) => (l === 'es' ? ['es'] : newsLangs().filter((x) => x !== 'es'));

export const newsIndexPaths = () => langs('other').map((l) => ({ params: { lang: l } }));
export const newsSectionPaths = (l) => langs(l).flatMap((x) => sections.filter((s) => inSection(s.slug, x).length).map((s) => ({ params: withLang(x, { section: s.slug }), props: { key: s.slug } })));
export const newsTagPaths = (l) => langs(l).flatMap((x) => usedTags(x).map((t) => ({ params: withLang(x, { tag: t }), props: { key: t } })));
export const newsArticlePaths = (l) => langs(l).flatMap((x) => sorted(x).map((n) => ({ params: withLang(x, { section: n.section, slug: n.slug }), props: { n } })));
