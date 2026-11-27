# CampusFlow security review

This review covers the current client-side project. CampusFlow does not yet have a login or server-side session, so the token and CSRF section records a design decision for future authentication rather than a feature that exists today.

## Audit table

| Threat | Where in CampusFlow | Mitigation | Checked with |
|---|---|---|---|
| Stored XSS through a project description | `ProjectDetailsPage.tsx`; user projects are saved in `localStorage` | React renders strings as text; `renderRichText` creates only text, `<strong>`, and `<br>` nodes; preview CSP restricts scripts | `richText.test.tsx`; local HTML-looking description check; preview CSP check |
| Tampered local project data | `useLocalStorage.ts` | The project type guard rejects malformed entries. Browser storage is untrusted and is not suitable for secrets or authorization data. | `guards.test.ts`; Week 5 malformed-storage check |
| Cross-site request forgery (future login) | Not present yet; relevant if the app later uses cookie-based sessions | Use a host-only `Secure; HttpOnly; SameSite=Lax` session cookie, a CSRF token, origin/fetch-metadata checks, and no state-changing `GET` endpoints | Design review against the OWASP CSRF guidance and MDN cookie guidance |
| Unapproved remote scripts, images, or requests | Built site loaded by `vite preview` | CSP allow-lists this app's own resources and the Open-Meteo API; objects and framing are disabled | Preview response-header check and page/forecast checks |
| Vulnerable or unexpected package versions | `package.json` and `package-lock.json` | `npm ci` installs the lockfile; local `npm audit` and a CI audit step report known advisories and fail CI at high severity | `npm audit`; `week09-security.yml` |
| Clickjacking by embedding CampusFlow | Preview response headers | `frame-ancestors 'none'` prevents the page from being embedded | Preview response-header check |

## Content Security Policy

The policy is configured in `vite.config.ts` under `preview.headers`. It applies to the production preview response, not the Vite development server. A production host must send the same policy as an HTTP response header.

| Directive | Policy | Meaning |
|---|---|---|
| `default-src` | `'self'` | Use this origin as the fallback source for fetch directives without a more specific rule. |
| `script-src` | `'self'` | Load scripts only from this origin; inline scripts and event handlers are not allowed. |
| `style-src` | `'self'` | Load styles only from this origin; inline styles are not allowed. |
| `img-src` | `'self' data:` | Load images from this origin or `data:` URLs. |
| `connect-src` | `'self' https://api.open-meteo.com` | Allow app requests and the weather API connection. |
| `object-src` | `'none'` | Disallow plugin/object content. |
| `base-uri` | `'self'` | Restrict the document's `<base>` URL to this origin. |
| `form-action` | `'self'` | Submit forms only to this origin. |
| `frame-ancestors` | `'none'` | Prevent other pages from embedding CampusFlow in a frame. |

The preview also sends `X-Content-Type-Options: nosniff` to prevent MIME-type sniffing and `Referrer-Policy: strict-origin-when-cross-origin` to limit referrer detail sent to other origins.

## Dependency audit

- The normal dependency tree reported **0 vulnerabilities** with `npm audit`.
- As a local exercise, `lodash@4.17.20` was temporarily installed. `npm audit` reported one high-severity affected package and listed command injection, regular-expression denial of service, template code injection, and prototype-pollution advisories. The high-severity template-import code-injection advisory affects Lodash through `4.17.23`; its patched Lodash release is `4.18.0` ([GitHub Advisory GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc)). The package was removed after the exercise; the final audit again reported **0 vulnerabilities**.
- CI runs `npm audit --audit-level=high` after `npm ci`. This blocks high and critical issues while keeping lower-severity results visible to the full local audit for review and prioritization.

## Session tokens and CSRF

CSRF is an attack where a page on another site causes a user's browser to send an unwanted action to a site where that user is already signed in. For example, an attacker could embed a form that attempts to change an account setting. The browser may attach the target site's session cookie automatically.

`SameSite=Strict` prevents the cookie from being sent on cross-site requests, including when a user follows an external link back to CampusFlow. `SameSite=Lax` allows the cookie on same-site requests and on certain top-level cross-site navigations, such as following a link, while withholding it from most cross-site subrequests and unsafe-method requests. Neither setting replaces a CSRF token or server-side origin checks.

If authentication is added, store the opaque session identifier in a host-only cookie such as `__Host-campusflow_session` with `Path=/; Secure; HttpOnly; SameSite=Lax` (and no `Domain`). `HttpOnly` keeps client-side JavaScript from reading the token; `Secure` restricts it to HTTPS; `SameSite=Lax` preserves normal link navigation while reducing cross-site cookie sending. Protect state-changing requests with a server-validated CSRF token and check `Origin` or Fetch Metadata headers. State changes must use non-`GET` methods. Do not put an authentication token in `localStorage`.

References: [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [MDN: CSRF](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF), [MDN: secure cookie configuration](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies), and [MDN: CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy).
