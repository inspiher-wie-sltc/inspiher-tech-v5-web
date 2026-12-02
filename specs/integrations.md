# InspiHer Tech V5.0 — Integrations & Launch Inputs

## Decisions to record

- **Registration:** provider, public URL, required fields, confirmation message, support owner, and data access/retention owner.
- **Submissions:** whether proposals are required; if so, provider, URL, file/format limits, deadline, and review owner.
- **Hosting and domain:** platform, domain/DNS owner, deployment access, backups, and rollback contact.
- **Analytics:** whether measurement is needed, selected privacy-conscious provider, approved events, and consent requirements.
- **Contact:** monitored mailbox or form destination, response owner, and spam protection.
- **Privacy and policies:** approved privacy notice, consent language, code of conduct, accessibility contact, and jurisdiction-specific review.

## Launch checklist

- [ ] Update confirmed event facts in `public/data/site-content.json`; leave unknown items null.
- [ ] Verify registration and submission flows, including mobile use, validation, success, and failure states.
- [ ] Confirm every date/time includes its time zone and matches the organizer's source of truth.
- [ ] Publish only approved names, biographies, logos, photos, and external links.
- [ ] Check keyboard access, focus visibility, reduced motion, contrast, responsive layouts, and page metadata.
- [ ] Confirm privacy, data access, retention/deletion, and analytics settings with the responsible owner.
- [ ] Assign a maintainer for event updates and test the deployment/rollback process.
