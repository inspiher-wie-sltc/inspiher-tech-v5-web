export function resolvePublicAsset(path) {
  if (!path || /^(https?:|data:|blob:)/i.test(path)) return path;

  const assetPath = String(path).replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${assetPath}`;
}
