# InspiHER v5.0 — Website Project Plan

**Status:** Draft for stakeholder review  
**Version:** 0.1  
**Prepared:** 30 November 2026  
**Working brief:** InspiHer Tech V5.0 is an Agentic AI based coding competition. Its program has two online sessions followed by one in-person final session. Dates, hosts, platforms, venue, eligibility, and challenge details still need confirmation.

## 1. Project summary

Plan, design, build, and launch a fully responsive, dark, neon-lit React website for InspiHer Tech V5.0. Use a transparent 3D-rendered cybernetic dragon-girl portrait in the hero, with no headset or visor. Scroll-linked portrait motion, animated section reveals, and a three-stage event timeline bring the Agentic AI competition to life while keeping event details readable and registration easy.

The experience should pair a confident editorial identity with useful technology: responsive layouts, accessible interactions, fast pages, a reliable registration journey, and analytics that answer whether the site is working.

## 2. Outcomes and measures

### Intended outcomes

- A first-time visitor can explain what InspiHER is, who it serves, and why it matters after a short visit.
- Interested visitors can find eligibility, dates, expectations, and registration without friction.
- Partners and sponsors can understand the opportunity and reach the right contact.
- The team can update key content and measure engagement without rebuilding the site.

### Initial success measures

Set numeric targets with the team after the audience and launch campaign are known. Track:

- Registration starts and completed registrations, and completion rate.
- Visits to About & Tracks, Schedule, FAQ, and Registration.
- Contact submissions and partner inquiries.
- Mobile usability, page performance, accessibility issues, and broken links.

Avoid choosing arbitrary conversion targets before you have traffic estimates or a baseline.

## 3. Audiences and key journeys

Validate these audiences through short interviews or a stakeholder workshop:

1. **Prospective participant:** Understands the event and criteria → checks tracks, schedule, and FAQs → registers.
2. **Returning participant or community member:** Finds current updates and next steps → registers or contacts the team.
3. **Sponsor or partner:** Understands mission, audience, and value → reviews partnership information → makes an inquiry.
4. **Referrer, family member, or supporter:** Quickly assesses credibility and shares the opportunity.

For each audience, document its top questions, needed proof, and desired action. Use those questions to decide page content.

## 4. Recommended scope

The current implementation is a single-page React site. Use [sitemap-v5.md](sitemap-v5.md) as the source of truth for its Hero, Challenge, Journey, Mindset, Registration, and FAQ sections. Registration remains an external link when its URL is confirmed.

### MVP sections and purpose

| Section | Primary job | Essential content / action |
|---|---|---|
| Hero | Explain and inspire | Clear event identity, character portrait, date countdown, and primary action |
| Challenge | Explain the opportunity | Agentic AI competition purpose and participant value |
| Journey | Show what happens | Two online sessions followed by an in-person final |
| Mindset | Set expectations | Guiding principles for building with agents |
| FAQ | Answer participant questions | Eligibility, event format, and registration details |
| Registration | Complete the main task | Confirmed registration URL and event requirements |

### Include in the first release

- Responsive, accessible design for phone, tablet, and desktop.
- Working navigation, page metadata, search/social sharing previews, and branded error/confirmation states.
- Registration flow or clearly linked registration provider, including a tested confirmation path.
- Contact and partner inquiry routes, with spam protection and a named owner for responses.
- Privacy notice and consent language appropriate to collected data and the target jurisdictions.
- Analytics events for key actions, with a privacy-conscious configuration.
- Content management approach and an editor handover guide.

### Defer unless a confirmed need justifies it

Member accounts, discussion boards, complex personalization, custom dashboards, native apps, and elaborate motion effects. Add these only after discovery identifies a user need, owner, budget, and maintenance plan.

## 5. Creative and technical direction

### Creative direction: “bold, human, future-facing”

Build a recognizable visual system around confident typography, strong contrast, generous whitespace, and authentic photography or illustration approved for use. Introduce a restrained digital motif—such as a progress line, modular grid, or subtle data-inspired graphic—to signal technology without making the site feel cold or generic.

Use motion to clarify progress or provide feedback, not as decoration that blocks reading. Provide reduced-motion behavior. Avoid stereotyped imagery and ensure people shown reflect the actual community and intended audience.

Before full design, prepare a one-page visual direction with references, palette, type, image approach, sample hero, and two competing concepts. Review it with representative users and stakeholders.

### Technical principles

- Prefer a maintainable, secure, mobile-first implementation over a bespoke stack for its own sake.
- Choose the platform based on who will maintain content, registration complexity, hosting constraints, and budget. A managed CMS/site platform is often suitable for a content-led site; a custom application is justified when registration or integrations require it.
- Use HTTPS, managed hosting, backups, least-privilege access, dependency updates, and a documented release/rollback process.
- Keep forms minimal: collect only what is needed, explain why, restrict access, and define retention/deletion ownership.
- Optimize image size, fonts, scripts, and loading; use semantic HTML and progressive enhancement.

**Decision to record during discovery:** CMS/hosting, registration system, analytics, domain/DNS owner, form delivery, and who handles ongoing updates.

## 6. Work phases and review gates

Estimate below is a planning range for a small team and a straightforward registration flow. It excludes long stakeholder delays and complex integrations. Re-estimate after discovery.

| Phase | Typical duration | Work and outputs | Exit / approval gate |
|---|---:|---|---|
| 0. Kickoff & discovery | 1 week | Project brief, stakeholder map, audience interviews, content inventory, constraints, success measures, risk/dependency list | Sponsor confirms goals, audiences, scope, owner, budget, and launch window |
| 1. Structure & content | 1 week | User journeys, sitemap, page outlines, content owners, registration decision, low-fidelity wireframes | Representative users can find the main actions in a prototype |
| 2. Visual design | 1–2 weeks | Visual directions, design system, responsive page designs, interaction states, handoff specs | Stakeholders approve direction and page designs; accessibility review completed |
| 3. Build & content integration | 2–4 weeks | Staging site, responsive pages, CMS/forms/integrations, analytics, metadata, content entry | Feature review passes against agreed acceptance criteria |
| 4. QA & launch readiness | 1 week | Content proof, device/browser checks, keyboard and screen-reader checks, performance review, security/privacy review, backup and rollback runbook | Critical issues closed; launch checklist signed by accountable owner |
| 5. Launch & learn | 1 week then ongoing | Production release, monitoring, analytics review, feedback collection, prioritized backlog | Owner accepts handover and schedules a 30-day review |

## 7. Roles and decisions

Assign named people; one person may hold multiple roles on a small project.

- **Executive sponsor / product owner:** Owns outcomes, scope trade-offs, approvals, and launch decision.
- **Project lead:** Maintains timeline, risks, decisions, and stakeholder communication.
- **Content lead:** Owns accurate copy, dates, policies, and updates.
- **UX/UI designer:** Research, information architecture, prototypes, visual system, and accessibility states.
- **Developer / implementation lead:** Platform, integrations, build, security, deployment, and technical handover.
- **Registration owner:** Form fields, eligibility, confirmation, data access, and response workflow.
- **Reviewers:** Representative prospective users plus legal/privacy or safeguarding reviewers where relevant.

Use a single decision log: decision, owner, date, options considered, rationale, and impact. Set one accountable approver per gate to avoid conflicting feedback.

## 8. Definition of done

The release is ready when:

- Every page has an accountable content owner and approved, current copy.
- The primary registration path works on common mobile and desktop sizes, including validation, error, success, and follow-up states.
- Navigation and forms are operable by keyboard; focus is visible; headings, labels, contrast, alt text, and reduced motion have been reviewed against WCAG 2.2 AA goals.
- No known critical or high-severity functional, privacy, or security issues remain.
- Key pages load quickly on typical mobile connections; measure Core Web Vitals in the chosen environment and fix clear bottlenecks.
- Analytics events have been verified and collect only approved data.
- Privacy, consent, and contact-response arrangements are approved for the audience and jurisdictions.
- The team has production access, backups, a rollback route, and a concise update guide.

## 9. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Audience or offer is unclear | Validate with interviews; write and test the one-sentence value proposition early |
| Registration details change late | Name a registration owner; agree fields, eligibility, dates, and confirmation copy before build |
| Content arrives late or is inconsistent | Set page owners and deadlines; use outlines and a content freeze before final QA |
| Personal information is over-collected | Minimize fields; agree purpose, access, retention, consent, and deletion before launch |
| Visual ambition hurts usability or speed | Prototype on mobile; test motion and page weight; keep effects optional and purposeful |
| Site has no post-launch owner | Assign maintenance, response, analytics review, and update responsibilities before release |

## 10. Immediate next steps

1. Name the sponsor, project lead, content lead, and registration owner.
2. Confirm the event purpose and challenge theme, host, audience, geography, eligibility, format, dates, and deadlines.
3. Agree the primary conversion and launch window; confirm budget and maintenance capacity.
4. Interview 5–8 prospective participants/supporters and 2–3 partners or referrers if accessible; validate their questions and terminology.
5. Inventory existing copy, images, logos, policies, registration tools, and domain/hosting access.
6. Approve the sitemap and low-fidelity journeys, then progress to visual concepts and a build estimate.

## 11. Project brief template for sign-off

- **Purpose:** What change should the website create?
- **Primary audience:** Who is the most important visitor?
- **Primary action:** What should that visitor do?
- **Offer:** What is InspiHER v5.0, in one plain-language sentence?
- **Proof:** What evidence, people, outcomes, or partners build trust?
- **Launch date and reason:** What is fixed, and what is flexible?
- **Budget and team:** Who is available, and what ongoing costs are acceptable?
- **Registration:** Which system owns submissions, follow-up, and personal data?
- **Content owner:** Who approves and updates each page?
- **Success measures:** Which actions and quality signals will be reviewed after launch?
- **Constraints:** Brand rules, languages, accessibility needs, privacy/jurisdiction, technology, and integrations.

---

**Review note:** This is a decision-ready starting plan, not a final delivery estimate. Confirm the assumptions and constraints in Sections 1 and 11 before committing to dates or selecting a platform.
