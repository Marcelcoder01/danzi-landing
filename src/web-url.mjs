/** @param {string | undefined} value */
export function webUrl(value) {
  const url = value ? URL.parse(value.trim()) : null;
  return url && ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
    ? url
    : undefined;
}
