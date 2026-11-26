import { Currency } from '../types';

export const AFFIRMATIONS = [
  "Eres hermosa tal cual eres, sin filtros ni condiciones.",
  "Nunca te olvides de ti misma: tu luz interior es tu mejor accesorio.",
  "Invertir en tu bienestar y autoimagen es tu mayor acto de amor propio.",
  "Un outfit no cambia quién eres, pero resalta la diosa que ya habitas.",
  "Camina con la frente en alto. El mundo es tu pasarela.",
  "La elegancia comienza en el momento en que decides ser tú misma."
];

// Approximate conversion rate used to display the BRL catalog values in USD.
const BRL_TO_USD = 0.20; // 1 BRL ≈ 0.20 USD (e.g. 100 BRL = $20 USD)

export function formatPrice(priceBRL: number, currency: Currency): string {
  const usd = priceBRL * BRL_TO_USD;
  return `$ ${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;
}
