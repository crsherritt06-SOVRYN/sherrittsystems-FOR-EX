# Turn Website into a Dedicated Website Build Sales Page

Refactor the website from focusing on AI Automation Audits to exclusively selling high-performance website builds. This simplifies the user experience, concentrates all traffic on a single high-conversion offer, and cleans up the codebase by removing legacy audit elements.

## User Review Required

> [!IMPORTANT]
> This change will remove the "Free Automation Audit" logic, components, and general audit intake forms. 
> Historical audit leads will still exist in the database, but they will be accessed via a renamed sidebar navigation link ("Legacy Audit Leads") to separate them from new website build inquiries.

## Open Questions

> [!NOTE]
> Do you have a preferred headline hook for the new Hero section? We propose:
> *"Your website is either a high-performance asset or a silent liability."*
> If you have a different version you prefer, let us know!

## Proposed Changes

### Routing & Configuration
***
#### [MODIFY] [App.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/App.tsx)
- Remove/Redirect the `/website-build` route to `/`.
- Clean up any unused imports.

### Landing Page & Main Content
***
#### [MODIFY] [LandingPage.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/pages/LandingPage.tsx)
- Reorganize the sections to feature:
  1. `Navbar`
  2. `Hero` (focused on Website Builds)
  3. `MainOffer` (re-inserted directly below Hero to present core shifts like attention compression and answer engine strategy)
  4. `WhoItsFor` (rewritten for website builds)
  5. `Process` (rewritten for the website build process)
  6. `WebsiteBuildForm` (the direct intake form instead of the general audit form)
  7. `FinalCTA`
  8. `Footer`
- Remove the `LeadMagnet` (Free Automation Audit) and `AuditForm` imports and sections.

#### [DELETE] [WebsiteBuildPage.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/pages/WebsiteBuildPage.tsx)
- Remove this temporary subpage, as the homepage now contains the core offer.

### Components
***
#### [MODIFY] [Hero.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/Hero.tsx)
- Rewrite headline, subheadline, and icons to target custom website design and performance.
- Update CTA to scroll directly to the website build intake form (`#build-form`).

#### [MODIFY] [WhoItsFor.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/WhoItsFor.tsx)
- Rewrite lists to describe businesses that need premium website builds vs. clients who are not a fit (e.g., those looking for cheap template builders).

#### [MODIFY] [Process.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/Process.tsx)
- Update step arrays to outline a 4-step web design/development process: Discovery, Design & Copy, Development, and Handover.

#### [MODIFY] [Navbar.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/Navbar.tsx)
- Change "Get a Custom Site" CTA href to `#build-form`.
- Make other navigation links scroll to target section IDs on the same page.

#### [MODIFY] [Footer.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/Footer.tsx)
- Remove the "/website-build" link and "Request Audit" link, updating them to point to page sections (`#who`, `#process`, `#build-form`).

#### [DELETE] [LeadMagnet.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/LeadMagnet.tsx)
- Delete this component since the "Free Automation Audit" is no longer offered.

#### [DELETE] [AuditForm.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/AuditForm.tsx)
- Delete this component since we are using `WebsiteBuildForm` exclusively.

### Admin Dashboard / CRM
***
#### [MODIFY] [AdminLayout.tsx](file:///Users/christophersherritt/SHERRITT%20SYSTEMS/sherritt-systems-ver-off/src/components/AdminLayout.tsx)
- Rename sidebar navigations:
  - "Audit Leads" -> "Legacy Audit Leads"
  - "Website Builds" -> "Website Leads"

## Verification Plan

### Automated Tests
- Run `npm run build` in the workspace directory to ensure there are no compilation or TypeScript errors.

### Manual Verification
- Launch the development server (`npm run dev`) and navigate the site.
- Verify the layout looks premium and high-end, responsive on mobile and desktop.
- Submit the intake form on the homepage and check that the Cal.com scheduling calendar appears.
- Log into the Admin panel and confirm that submissions populate under the "Website Leads" dashboard.
