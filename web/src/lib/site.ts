export const SITE_BASE_PATH = "/drti_test";

export function withBasePath(path: string) {
  if (!path.startsWith("/")) {
    return path;
  }

  return `${SITE_BASE_PATH}${path}`;
}
