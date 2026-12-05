import { t as tx } from "@/i18n/t";

/**
 * Accepted-payment row in the footer (Hostinger's card strip, 2026-12-05).
 *
 * ONLY the methods the WHMCS checkout actually takes: the "Credit/Debit Card"
 * gateway is PayPal Advanced Card Processing (Visa, Mastercard, American
 * Express, Discover in the US) and the second gateway is PayPal itself
 * (tblpaymentgateways: paypal_acdc + paypal_ppcpv). Add a mark only when a
 * gateway for it is live. No "and more": there is no more.
 *
 * Simple vector acceptance marks, 60×40 white tiles like the reference.
 */
const TILE = "flex h-10 w-[60px] items-center justify-center overflow-hidden rounded-md bg-white ring-1 ring-line";

function Visa() {
  return (
    <svg viewBox="0 0 60 40" className="h-10 w-[60px]" aria-hidden="true">
      <text x="30" y="26" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="17" fontWeight="900" fontStyle="italic" fill="#1A1F71" letterSpacing="-0.5">
        VISA
      </text>
    </svg>
  );
}

function Mastercard() {
  return (
    <svg viewBox="0 0 60 40" className="h-10 w-[60px]" aria-hidden="true">
      <circle cx="24" cy="20" r="11" fill="#EB001B" />
      <circle cx="36" cy="20" r="11" fill="#F79E1B" />
      <path d="M30 10.8a11 11 0 0 1 0 18.4 11 11 0 0 1 0-18.4Z" fill="#FF5F00" />
    </svg>
  );
}

function Amex() {
  return (
    <svg viewBox="0 0 60 40" className="h-10 w-[60px]" aria-hidden="true">
      <rect width="60" height="40" fill="#2E77BC" />
      <text x="30" y="25" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fontWeight="900" fill="#fff" letterSpacing="0.3">
        AMEX
      </text>
    </svg>
  );
}

function Discover() {
  return (
    <svg viewBox="0 0 60 40" className="h-10 w-[60px]" aria-hidden="true">
      <text x="5" y="24" fontFamily="Arial, Helvetica, sans-serif" fontSize="9.5" fontWeight="800" fill="#231F20">
        DISC
      </text>
      <circle cx="32.5" cy="20.6" r="4.6" fill="#F48120" />
      <text x="37.5" y="24" fontFamily="Arial, Helvetica, sans-serif" fontSize="9.5" fontWeight="800" fill="#231F20">
        VER
      </text>
    </svg>
  );
}

function PayPal() {
  return (
    <svg viewBox="0 0 60 40" className="h-10 w-[60px]" aria-hidden="true">
      <text x="30" y="25" textAnchor="middle" fontFamily="Verdana, Arial, sans-serif" fontSize="12" fontWeight="800" fontStyle="italic">
        <tspan fill="#003087">Pay</tspan>
        <tspan fill="#009CDE">Pal</tspan>
      </text>
    </svg>
  );
}

const MARKS = [
  { name: "Visa", Mark: Visa },
  { name: "Mastercard", Mark: Mastercard },
  { name: "American Express", Mark: Amex },
  { name: "Discover", Mark: Discover },
  { name: "PayPal", Mark: PayPal },
] as const;

export function PaymentMarks() {
  return (
    <ul className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-nowrap" aria-label={tx("Accepted payment methods")}>
      {MARKS.map(({ name, Mark }) => (
        <li key={name} className={TILE} title={name}>
          <Mark />
          <span className="sr-only">{name}</span>
        </li>
      ))}
    </ul>
  );
}
