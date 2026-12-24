/**
 * Builds a proxied Google Drive thumbnail URL.
 * Keep using this until photos are migrated.
 */
export function getImageUrl(fileId, width = 800) {
  if (!fileId) return '';
  const googleUrl = `https://drive.google.com/thumbnail?id=${fileId}&sz=w${width}`;
  return `${process.env.REACT_APP_PROXY_URL}/api/proxy-image?url=${encodeURIComponent(googleUrl)}`;
}

/**
 * Optional helper for full ImageKit-style responsive srcSets later.
 * Currently unused – kept for future photo upgrade.
 */
export function getImageSrcSet(baseUrl) {
  return {
    src: `${baseUrl}?tr=w-1200`,
    srcSet: `${baseUrl}?tr=w-600 600w, ${baseUrl}?tr=w-800 800w, ${baseUrl}?tr=w-1200 1200w, ${baseUrl}?tr=w-1600 1600w`,
  };
}