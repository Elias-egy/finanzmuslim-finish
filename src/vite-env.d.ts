/// <reference types="vite/client" />

/** Adressen aller Fotos unter public/blog, erzeugt von vite-plugin-blog-fotos.ts. */
declare module "virtual:blog-fotos" {
  const fotos: string[];
  export default fotos;
}
