# CP02 v0.3 — local-only desktop/mobile preview and QA

Do not deploy, enable Pages, merge, or change DNS. This repository is public source; no public preview server is authorized. The local-only prototype links to the existing approved shared interest/voucher Jotform; it has no internal form submission endpoint or analytics. All external links are review-only.

## Checkout candidate
```sh
git clone --single-branch --branch redesign/cp02-mobile-first https://github.com/dhanibaskhara/daftarunsera.git daftarunsera-cp02
cd daftarunsera-cp02
git rev-parse HEAD
python3 -m http.server 8080 --bind 127.0.0.1
```
Open http://127.0.0.1:8080/ in browser on the same machine. Do not bind to 0.0.0.0. Use DevTools responsive viewport 1440 x 900 and 390 x 844, then additional widths 320, 375, 768, 1024. Set zoom 100%. Verify fonts loaded, original logo/favicon served, image crop excludes old claims and QR. If crop leaks claims, remove preview image before continuing; replace with verified standalone campus photo.

## Optional screenshots (separate terminal, local browser)
If Playwright CLI and Chromium are already available:
```sh
mkdir -p /tmp/daftarunsera-qa
npx playwright screenshot --browser chromium --viewport-size="1440,900" --wait-for-timeout=1200 --full-page http://127.0.0.1:8080/ /tmp/daftarunsera-qa/desktop.png
npx playwright screenshot --browser chromium --viewport-size="390,844" --wait-for-timeout=1200 --full-page http://127.0.0.1:8080/ /tmp/daftarunsera-qa/mobile.png
```
Use browser DevTools screenshots instead if Playwright is not installed. Screenshot evidence must be labeled with exact checked-out SHA. Do not publish screenshots containing PII or candidate data.

## QA path
1. Landing -> header/hero/sticky/fees/closing primary CTA -> #minat.
2. Select each optional program (or skip selection). Click Isi Form Minat in #minat. Expected: review interception shows exact existing Jotform URL, no data submitted and no network or storage.
3. Verify interest and voucher CTAs both use exactly https://form.jotform.com/262082798783069; official PMB remains https://pmb.unsera.ac.id/. No query parameters/prefill; count neither click as a lead. Do not submit data or send messages.
4. DevTools Network: only local static asset requests; no GA4, GTM, Meta Pixel, third-party font, or form requests. Test keyboard focus, FAQ and no horizontal overflow. Check sticky mobile CTA does not obscure page content at 320 and 390.
5. Verify old campaign image crop and exact archived logo/favicon blob hashes. Actual independent campus photographs and usage permissions still pending. 
6. Record source fees and RPL conflict; do not declare fee approval until confirmed. Check blog URL map against main archive; article content reconciliation and serving old paths remain release gates.

Status: screenshot render not executed in Chat; the local sandbox could not retrieve GitHub binary assets or source via network. This runbook enables Mrs. Dot to generate actual desktop/mobile evidence without public deployment.
