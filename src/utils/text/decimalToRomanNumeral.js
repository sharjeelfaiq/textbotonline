import { decimalToRoman } from "number-pro";

const MAX_NUMBER = 1_000_000;

// decimalToRoman() never ends for a number with decimals, such as 4.5, and
// freezes the page for a very large one.
export function decimalToRomanNumeral(text) {
  const number = Math.abs(Number(text));
  if (!Number.isInteger(number) || number > MAX_NUMBER) {
    throw new RangeError(`Enter a whole number up to ${MAX_NUMBER}.`);
  }
  return decimalToRoman(number);
}
