/* ==========================================================================
   ÁLBUNS DE FOTOS — lidos automaticamente das pastas, sem mexer no código.

   Onde ficam:  src/assets/portfolio/<nome-do-album>/
   Formatos:    .jpg, .jpeg, .png ou .webp (pode usar a foto original da câmara)

   ➕ Adicionar foto  → copie o ficheiro para a pasta do álbum.
   ➖ Remover foto    → apague o ficheiro.
   🔀 Mudar a ordem   → as fotos aparecem por ordem do nome: 01, 02, 03...
                        (renomeie para mudar a ordem; a 01 é a capa).
   🔁 Substituir      → grave a nova foto com o mesmo nome por cima da antiga.
   🆕 Novo álbum      → crie uma pasta nova e ligue-a a um cartão em src/config/site.js
                        com  media: { album: "nome-da-pasta" }.

   No build, cada foto é redimensionada e convertida em WebP em dois tamanhos:
   - grande  (máx. 1600 px) → galeria em ecrã inteiro
   - média   (máx. 900 px)  → slider dos cartões
   ========================================================================== */

const PATTERN = "../assets/portfolio/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}";

const large = import.meta.glob("../assets/portfolio/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
  query: { w: "1600", h: "1600", fit: "inside", withoutEnlargement: "", format: "webp", quality: "80", as: "metadata" },
});

const medium = import.meta.glob("../assets/portfolio/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
  query: { w: "900", h: "900", fit: "inside", withoutEnlargement: "", format: "webp", quality: "76", as: "metadata" },
});

const collator = new Intl.Collator("pt", { numeric: true, sensitivity: "base" });

/** { "casamento-01": [{ src, thumb, width, height }, ...], ... } */
export const albums = Object.keys(large)
  .sort(collator.compare)
  .reduce((acc, path) => {
    const folder = path.split("/").slice(-2, -1)[0];
    const big = large[path];
    const mid = medium[path];
    (acc[folder] ||= []).push({
      src: big.src,
      thumb: mid?.src || big.src,
      width: big.width,
      height: big.height,
    });
    return acc;
  }, {});

export function getAlbum(name) {
  const photos = albums[name];
  if (!photos && import.meta.env.DEV) {
    console.warn(`[Black November] Álbum "${name}" não encontrado em src/assets/portfolio/ (${PATTERN})`);
  }
  return photos || [];
}
