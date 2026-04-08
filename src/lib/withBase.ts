const EXTERNAL_PROTOCOL_RE = /^(?:[a-z][a-z\d+\-.]*:)?\/\//i;

export function withBase(path: string | undefined) {
  if (!path) {
    return path;
  }

  if (
    EXTERNAL_PROTOCOL_RE.test(path) ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.startsWith("#")
  ) {
    return path;
  }

  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (!basePath) {
    return normalizedPath;
  }

  if (normalizedPath === basePath || normalizedPath.startsWith(`${basePath}/`)) {
    return normalizedPath;
  }

  return `${basePath}${normalizedPath}`;
}
