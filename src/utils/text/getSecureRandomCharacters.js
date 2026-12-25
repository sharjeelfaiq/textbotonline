const CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-!%*~`_()[]{}<>";

export const MIN_RANDOM_CHARACTERS = 8;
export const MAX_RANDOM_CHARACTERS = 128;

// Good enough for passwords: crypto.getRandomValues(), and every character is
// equally likely.
export function getSecureRandomCharacters(length) {
  // Bytes from this limit up would make the first characters more likely.
  const limit = 256 - (256 % CHARACTERS.length);
  const bytes = new Uint8Array(length);
  let result = "";

  while (result.length < length) {
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte < limit && result.length < length) {
        result += CHARACTERS[byte % CHARACTERS.length];
      }
    }
  }

  return result;
}
