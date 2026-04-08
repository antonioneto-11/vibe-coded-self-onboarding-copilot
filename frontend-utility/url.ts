export const getDealIdFromUrl = (): string => {
  const result = globalThis.location.pathname.match(/deals\/(\d+)/);
  return result ? result[1] : '';
};

export const getCompanyIdFromUrl = (): string => {
  const result = globalThis.location.pathname.match(/companies\/([^/]+)/);
  return result ? result[1] : '';
};

export const addParamsToUrl = (
  redirectUrl: string,
  params: Record<string, string>
): string => {
  const url = new URL(redirectUrl);

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      url.searchParams.append(key, value);
    }
  }

  return url.toString();
};

export const redirectWindow = (redirectUrl: string): void => {
  globalThis.location.assign(redirectUrl);
};

export const safeRedirect = (
  path: string | undefined | null,
  fallback: string | undefined | null = null
) => {
  try {
    if (!path && !fallback)
      throw new Error(`Invalid path: ${path} and fallback: ${fallback}`);

    const uri = new URL(path ?? fallback, globalThis.location.href);

    if (uri.hostname !== globalThis.location.hostname)
      throw new Error(`Invalid hostname: ${uri.hostname}`);

    return globalThis.location.assign(uri.href);
  } catch (e) {
    console.error('Failed to redirect with error: ', e);
  }
};
