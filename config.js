// Public site configuration for ARTEX Wi-Fi Defense.
// This repository serves the marketing site only. Installers are not hosted here.
//
// stripeCheckoutUrl is the live Stripe Payment Link.
// Download buttons append client_reference_id so Stripe records the platform:
//   ?client_reference_id=artex-wifi-defense-windows
//   ?client_reference_id=artex-wifi-defense-macos-linux
// After payment, Stripe redirects the buyer to https://jpsecurenet.ai/membership.
window.JPSECURENET_CONFIG = {
  stripeCheckoutUrl: "https://buy.stripe.com/dRmcN6d65aJ6ek387e5sA00",
  clientReferenceIds: {
    windows: "artex-wifi-defense-windows",
    "macos-linux": "artex-wifi-defense-macos-linux"
  }
};
