import fotos from "virtual:blog-fotos";

const DA = new Set(fotos);

/** Liegt das Foto (Adresse wie „/blog/halal-etf/x.jpg“) wirklich unter public/blog? Nur dann bindet ein Beitrag es ein. */
export const fotoDa = (src: string): boolean => DA.has(src);
