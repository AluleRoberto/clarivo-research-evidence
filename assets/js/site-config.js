/*
 * Public site configuration. GitHub Pages is a static host, so never place
 * secrets, mobile-money PINs, API keys, private banking details or client data here.
 */
window.CLARIVO_CONFIG = Object.freeze({
  siteName: "Clarivo Research & Evidence",
  tagline: "Clear evidence. Better decisions.",
  canonicalBase: "https://clarivoresearch.tech",
  contactEmail: "contact@clarivoresearch.tech",
  publicLocation: "Kampala, Uganda · Remote",
  responseWindow: "We normally acknowledge qualified enquiries within two working days.",
  payment: Object.freeze({
    currencyLocal: "UGX",
    currencyInternational: "USD",
    mtnMomoPayEnabled: true,
    airtelMoneyPayEnabled: true,
    bankTransferEnabled: true,
    internationalTransferEnabled: true,
    publishMerchantCode: false,
    merchantMessage: "Verified merchant or account details are supplied only on an approved Clarivo invoice."
  })
});
