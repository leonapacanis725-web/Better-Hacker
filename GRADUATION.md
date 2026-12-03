# Better Hacker Graduation

**Status: Product specification — not yet a live graduation feature.**

Better Hacker graduation recognizes learners who complete the full agreed learning path. Graduation is available to **both Free and Pro learners**. A paid plan is not required.

## Graduation requirements

A learner must complete every item below:

- [ ] All 8 core cybersecurity lessons.
- [ ] Both supplemental lessons:
  - Computer Fundamentals & Security Tools
  - Incident Response
- [ ] All 4 practice tracks:
  - Reconnaissance
  - Network Analysis
  - Linux Challenges
  - Defensive Security
- [ ] All 7 defensive investigations.
- [ ] All 11 Better Hacker field guides.

Partial completion does not qualify. Reviewing or repeating an activity must not create duplicate completion credit. Existing progress records and stable activity IDs must be preserved.

## Graduate diploma

After all requirements are completed, the learner may receive a downloadable **Better Hacker Certificate of Completion — Cybersecurity Foundations** containing:

- Graduate's name.
- Certificate title.
- Completion date.
- Unique certificate ID.
- Better Hacker branding.
- A certificate verification link.

The certificate recognizes completion of Better Hacker's educational curriculum. It is **not** an accredited degree, professional license, or third-party industry certification, and must not imply employment or professional experience.

## Eligibility and access

- Free and Pro learners follow the same graduation requirements.
- Graduation is an educational achievement, not a paid-plan feature.
- Pro job-access benefits remain separate from graduation eligibility.

## Implementation safeguards

The current platform stores learning progress in the learner's browser. Browser-local progress can be edited or cleared and is not independently verified across devices. Therefore:

1. Preserve the existing local progress keys and completion behavior.
2. Build the graduation progress view from existing completion evidence wherever possible; add only the missing completion tracking for field guides.
3. Do not describe a browser-only completion check as secure or independently verified.
4. Do not issue a publicly verifiable certificate ID or claim server-side verification until an authenticated, server-backed verification flow exists.
5. Until that verification flow exists, clearly label any generated document as a local Better Hacker certificate of completion, with its verification limitations disclosed.
6. Do not add a new paid gate, require a Pro subscription, or change the existing Stripe checkout flow as part of graduation.

## Suggested learner experience

1. Show a graduation checklist with progress for each requirement group.
2. Keep incomplete items linked to their existing lessons, practice tracks, investigations, or field guides.
3. Unlock the certificate only when every required item is complete.
4. Let the learner enter the name to print on the certificate.
5. Generate a downloadable PDF and provide clear verification information appropriate to the platform's actual capabilities.

This document records the agreed graduation policy and implementation boundaries. It does not mean the graduation interface, PDF generation, or verification service is already deployed.
