# Security and privacy notes

## Public static files

Everything committed to this GitHub Pages repository is public. Never put API keys, passwords, mobile-money PINs, one-time passwords, private bank details, personal phone numbers, confidential client files, identifiable participant information or unpublished datasets in this folder.

## Contact form

The included form validates fields and prepares an email in the visitor's email application. It does not upload files or store data in a Clarivo database. A future hosted form must receive a privacy, spam, retention and access-control review before activation.

## Payment safety

The site intentionally does not publish merchant codes or account numbers. Verified details belong on an approved invoice. Do not add a personal payment number merely to make the page appear complete.

## Recommended response headers

GitHub Pages does not provide repository-controlled custom response headers. If the custom domain is proxied through a service that can safely set headers, test a policy similar to the following before enabling it:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' https://images.unsplash.com https://upload.wikimedia.org data:; script-src 'self' 'unsafe-inline'; style-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

The inline allowance is needed for JSON-LD in the current pages. A stricter version can use hashes or move structured data to another publication pattern. Do not copy headers into production without testing the full site.

## Reporting a concern

Use the verified contact route published on the live site. Do not include exploit code, credentials or personal data in a public GitHub issue.
