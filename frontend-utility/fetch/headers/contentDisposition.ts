/**
 * Parses the UTF-8 file name from the Content-Disposition header
 *
 * Supports both standard filename and RFC 5987 filename* (UTF-8 encoded) formats:
 * - filename="example.pdf"
 * - filename*=UTF-8''%E4%B8%AD%E6%96%87.pdf
 * - filename*=UTF-8'en'%E4%B8%AD%E6%96%87.pdf (with language tag)
 *
 * @param headers response headers
 * @returns the parsed UTF-8 file name or empty string
 */
export const parseFileName = (headers: Headers): string => {
  const dispositionHeader = headers.get('content-disposition');

  if (!dispositionHeader) return '';

  try {
    // Try RFC 5987 filename* first (UTF-8 encoded)
    // Format: charset'language'value where language can be empty or non-empty
    const utf8Match = dispositionHeader.match(
      /filename\*\s*=\s*(?:UTF-8|utf-8)'[^']*'(.+?)(?:;|$)/i
    );
    if (utf8Match) {
      return decodeURIComponent(utf8Match[1].trim());
    }

    // Fall back to standard filename parameter
    // Try quoted filename first (semicolons are valid inside quotes)
    // Use [^"]* to allow empty strings (e.g., filename="")
    const quotedMatch = dispositionHeader.match(/filename\s*=\s*"([^"]*)"/i);
    if (quotedMatch) {
      return quotedMatch[1].trim();
    }

    // Fall back to unquoted filename (semicolons are delimiters)
    const unquotedMatch = dispositionHeader.match(/filename\s*=\s*([^;\s]+)/i);
    if (unquotedMatch) {
      return unquotedMatch[1].trim();
    }

    return '';
  } catch (e) {
    if (e instanceof TypeError || e instanceof URIError) {
      return '';
    }

    throw e;
  }
};
