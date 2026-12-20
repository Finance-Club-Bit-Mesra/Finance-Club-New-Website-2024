function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Generates an inline SVG data URI displaying "<filename> missing"
 * so missing images or media never crash the build or show broken icons.
 */
export function createMissingAssetDataUri(filename) {
  const safeName = filename || 'resource';
  const label = `${safeName} missing`;
  const fontSize = label.length > 32 ? 12 : label.length > 24 ? 14 : 16;

  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">',
    '<rect width="100%" height="100%" fill="#f3f4f6"/>',
    '<rect x="8" y="8" width="384" height="284" fill="none" stroke="#d1d5db" stroke-width="2" stroke-dasharray="8 6" rx="8"/>',
    `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="500">${escapeXml(label)}</text>`,
    '</svg>',
  ].join('');

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
