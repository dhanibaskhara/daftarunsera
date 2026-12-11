# CP02 — Brief UX mobile-first / draft v0.1
Status: REVIEW ONLY. No merge, deploy, Pages, DNS or data migration. Owner approved design work 2026-12-11. Chat Project owns UX/HTML; Mrs. Dot owns archive, original favicon and QA.

## Outcome
One-page static admissions acquisition landing page, not the official PMB portal. Support prospective S1/S2/RPL students and parents with informed next steps, not a forced form funnel.

## Layout
1. Text brand placeholder and anchor navigation
2. Hero, two distinct paths, authentic photo slot
3. Three-step orientation strip
4. Program education S1/S2/RPL, official catalog and consultation
5. Voucher information, separate external Jotform CTA, no amount/deadline
6. Academic/finance/campus information, photo/video/testimonial placeholder
7. Official PMB process summary and separate portal CTA
8. Native accessible FAQ
9. Closing CTA, contact/footer and mobile quick actions

## CTA contract — draft only
- voucher: https://form.jotform.com/262082798783069 (exact legacy URL; availability/terms/approval pending)
- official-pmb: https://pmb.unsera.ac.id/ (institutional URL per inventory, proposed as distinct destination, owner review mandatory)
- consultation: https://wa.me/6287788902251 (existing contact, verify ownership)
- program: https://unsera.ac.id/fakultas-dan-prodi/
- information: https://info-pmb.unsera.ac.id/ and https://unsera.ac.id/
- Internal anchors guide users to explanatory sections before external CTA.
- No form, no prefilled personal data, no tracking, no submission QA. JS intercepts all non-anchor links in draft; JS disabled permits native href navigation, so offline review must not submit. This is not access control. No deployment authorized.

## Design system (provisional, not official brand)
Navy #142d4c, deep #10233b, gold #f4c64d, white #ffffff, paper #f5f7fa, ink #172b40. System sans-serif, no remote fonts. 10px buttons, 18px cards, min 48px main CTA, visible keyboard focus, reduced motion, native details. Authentic images only after Mrs. Dot verifies source, permission, suitable size and manifest. No hotlinks or copied archive media in draft.

## Claims gate
No numeric fees/voucher, countdown, accreditation badges, unverified admissions schedule, testimonial quote, guaranteed outcomes. Program availability, address/contact, process wording, privacy and institutional logo must be approved. Existing inventory is historical not source of truth for active promo. Review old article URL/redirect plan before cutover; single page decision does not authorize deleting legacy content.

## QA handoff (Mrs. Dot)
- Verify branch HEAD and file diff vs baseline 4b16195421b1f1c27930c7dfcca918f5ecdadd3b; do not overwrite archive.
- View local preview at 320, 375, 390, 768, 1024, 1440 px; check no overflow, CTA bar/safe area, anchor navigation, focus, contrast, keyboard FAQ, reduced motion.
- Check external href allowlist and semantics; QA must not submit or send messages. Verify draft intercept and no network requests for trackers.
- Reconcile original logo, favicon, hero photos, campaign poster, video, and testimonial media with manifest + usage rights; propose copy to serving assets after approval. Do not use video chunks in browser; reconstruct and hash verify offline first.
- Check noindex, no analytics, no CNAME, no Pages changes. Report screenshots, defects and evidence with branch SHA. No production GO.
