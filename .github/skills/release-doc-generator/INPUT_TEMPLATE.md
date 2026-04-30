# Release Document Generator - Input Template

Use this template to structure feature context for the release-doc-generator skill.

## Single File: Feature List Only

```markdown
# Release Context

Release: REL-1
Date: 2026-05-15
Team: Frontend Team

## Features

- User authentication (signup, login, logout)
- User profile management (edit bio, avatar)
- Settings page (theme, notifications, privacy)
- Data export (download user data as JSON)
```

## Multiple Context Files (Recommended for Better Results)

### Multi-File Request Structure

```
Generate release documents for REL-2

Features file: docs/agile-sdlc-documents/archive/mvp/features.md
Context files:
  - docs/agile-sdlc-documents/technical-specs/technical-blueprint.md
  - docs/solutions/payment-solution-design.md
```

### What Each Context File Contributes

| File | Impact | Example Location |
|------|--------|------------------|
| **Feature List** | Seeds epics and stories | `archive/mvp/features.md` |
| **Solution Design** | Enriches acceptance criteria and test cases | `solutions/payment-solution-design.md` |
| **Technical Blueprint** | Seeds ADRs and architecture decisions | `technical-specs/technical-blueprint.md` |
| **Architecture Diagram** | Clarifies system boundaries and component relationships | `technical-specs/architecture-diagram.md` |
| **API Specification** | Refines task estimates and integration story details | `specs/api-spec.md` |
| **Data Model** | Influences database-related ADRs and data validation tasks | `specs/data-model.md` |
| **Security Requirements** | Adds compliance/security gates and auth/encryption tasks | `compliance/security-requirements.md` |

```markdown
# Release Context: REL-2 - MVP Platform Launch

Release: REL-2
Date: 2026-06-01
Team: Frontend + Backend
Sprint Duration: 2 weeks

## Business Objective
Enable users to authenticate, manage profiles, configure settings, and export data to reduce onboarding friction and improve retention.

## Features

### Core Authentication
- User signup with email/password
- Email verification workflow
- Login with session management
- Logout and session expiry
- Password reset flow

### User Profiles
- Profile edit page (name, bio, avatar upload)
- Profile view page (public profile card)
- Profile validation (required fields, constraints)

### Settings Page
- Theme selection (light/dark/system)
- Notification preferences (email frequency, in-app toggle)
- Privacy settings (profile visibility, data sharing consent)

### Data Management
- Data export endpoint (JSON format)
- Export confirmation workflow
- Download history tracking

## Technical Constraints
- Must use Next.js App Router
- Styling via Tailwind CSS
- UI components from Shadcn
- Backend API documented in OpenAPI
- All components must have Test Library coverage
```

## How the Generator Processes Multi-File Input

1. **Reads all provided files** and extracts:
   - Features → Epic seeds
   - Technical blueprint → ADR decisions, architecture constraints
   - Solution design → User story details, acceptance criteria depth
   - API spec → Task estimates, integration requirements
   - Data model → Database tasks, ADR database decisions
   - Security requirements → Compliance gates, auth/encryption tasks

2. **Synthesizes across files** to:
   - Cross-reference features to technical constraints
   - Ground acceptance criteria in solution design
   - Seed ADRs with architecture evidence
   - Calibrate estimates using API/schema complexity
   - Add compliance gates from security requirements

3. **Generates cohesive artifacts** where:
   - Epic outcomes cite technical blueprint
   - User stories reference solution design specifics
   - ADRs cite architecture decisions from blueprint
   - Task estimates reflect API/data model complexity
   - Quality gates include security/compliance checks
   - Traceability links all inputs together

## Tips for Best Results with Multiple Files

✅ **Do:**
- Provide feature list as baseline (always)
- Add technical blueprint if architecture is defined
- Include solution design for user-facing decisions
- Add API spec for accurate task estimates
- Include security requirements for compliance domains
- Reference file paths consistently (relative to project root)

❌ **Don't:**
- Provide conflicting information across files (agent will resolve, but consistency is better)
- Include incomplete specs (partial API specs may cause confusion)
- Mix different concerns in one file (keep features, architecture, design separate)

## When to Use Each Approach

| Scenario | Use | Files |
|----------|-----|-------|
| Sprint planning kick-off | Feature list only | `features.md` |
| Design phase is complete | Features + blueprint + design | `features.md`, `blueprint.md`, `design.md` |
| Building payment system | All files including security | `features.md`, `blueprint.md`, `api-spec.md`, `security-reqs.md` |
| Large enterprise release | All available context | All 7+ files |
| Quick feature update | Features only | `features.md` |

## Real-World Example: This Project

**Input file:** `docs/agile-sdlc-documents/archive/boilerplate/initial-feature-list-ideas.md`

```markdown
Boilerplate features
- Front-end first Next.js App Router foundation (Shadcn + Tailwind)
- example multiple layouts
    - header + body/content + footer 
    - fullscreen layout
- "basic components" showcase page
- Testing Library setup
```

**Output:** 6 release artifacts in `docs/agile-sdlc-documents/releases/release-0/`
- 6 epics, 7 stories, 12 sprint tasks, complete traceability, 6 ADRs, quality gates

---

**Ready to use?** Invoke the skill with your feature context and release number:

```
Generate release documents for REL-1 from this feature context: [paste or reference your features]
```