export const DRTI_EXPORT_POSTER_ID = "drti-poster-export";

export function buildPosterFileName(code: string) {
  return `drti-${code}-poster.png`;
}
