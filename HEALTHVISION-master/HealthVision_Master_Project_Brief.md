# HealthVision Master Project Brief

Status: Working product strategy and build guide  
Owner: Omar Bahaa
Project: HealthVision  
Market: Gulf private clinics and hospitals  
Core direction: Automation-first healthcare intelligence SaaS

## 1. Executive Summary

HealthVision is an automated healthcare intelligence SaaS for Gulf clinics and hospitals.

The product is not a Power BI template business, not a static dashboard delivery service, and not a Google Drive file package. HealthVision is a software platform where each client signs in, connects data sources, gets access to the modules they pay for, and monitors live operational intelligence from one secure web portal.

The platform vision includes six intelligence modules:

1. Revenue Cycle Intelligence
2. Marketing and Acquisition Intelligence
3. Patient Flow Intelligence
4. Clinical Quality Intelligence
5. Workforce Intelligence
6. Chronic Disease Intelligence

The first pilot-ready wedge is Revenue Cycle Intelligence because it has the clearest buyer, the clearest ROI, and the strongest pain: claim rejections, payer delays, unpaid balances, and revenue leakage.

The correct strategy is:

```text
Big vision: 6-module healthcare intelligence platform.
First wedge: Revenue Cycle Automation.
```

The website should sell the full HealthVision platform. The first real implementation should start with Revenue Cycle.

## 2. What HealthVision Is

HealthVision is a secure SaaS platform that connects financial, operational, clinical, marketing, workforce, and chronic disease data into one monitoring layer for healthcare leaders.

The platform helps clinics and hospitals answer:

- Where are we losing revenue?
- Which payers are rejecting or delaying claims?
- Which departments are overloaded?
- Which doctors or specialties are underutilized?
- Which campaigns create real appointments and revenue?
- Which quality indicators need attention?
- Which workforce patterns are hurting performance?
- Which chronic disease cohorts need follow-up?

The goal is not to give leaders another manual report. The goal is to give them automated monitoring, alerts, and decision-ready dashboards that update from connected data.

## 3. What HealthVision Is Not

HealthVision is not:

- A Power BI file delivery business
- A one-time dashboard template package
- A manual Excel reporting service
- A Google Drive delivery workflow
- A generic clinic website
- A consulting-only business
- A product that depends on the client manually refreshing reports

Power BI can be used for internal prototyping or sales demos, but it should not be the production product surface for client data. Production dashboards should be native web dashboards inside HealthVision.

Do not use Power BI Publish-to-Web for real client data.

## 4. Core Product Flow

The real product flow is:

```text
Hospital or clinic data systems
-> automated data connector
-> HealthVision data model
-> KPI engine
-> dashboard modules
-> alerts and insights
-> secure client web app
-> paid module access
```

The client should experience HealthVision as:

1. Sign in
2. Land directly inside their clinic or hospital account
3. View paid modules
4. Check sync status
5. Monitor KPIs
6. Investigate alerts
7. Export or share insights when needed

There should be no organization chooser in the normal client experience. After login, HealthVision should automatically open the client's own clinic or hospital account. Multi-organization switching is not part of the MVP client flow.

## 5. Product Positioning

Primary positioning:

```text
HealthVision
Automated intelligence for Gulf healthcare operators.
```

Supporting line:

```text
Connect operational, financial, clinical, marketing, workforce, and chronic disease data once. Monitor performance from one secure platform without manual reporting.
```

First commercial wedge:

```text
Start with a 30-day Revenue Cycle Automation Pilot.
```

Main promise:

```text
HealthVision helps healthcare leaders see performance problems before they become month-end surprises.
```

Avoid overpromising "true real-time" for every client. Use accurate language:

- automated sync
- scheduled refresh
- continuous monitoring
- near-real-time where supported
- daily, hourly, or custom refresh depending on system access

## 6. Target Market

Primary market:

- UAE private clinics
- Saudi private clinics and hospital groups
- Qatar private clinics
- Bahrain private clinics
- Gulf specialty centers and outpatient groups

Ideal first customers:

- Clinics with meaningful billing volume
- Clinics that use HIS, ERP, billing, CRM, or appointment systems
- Clinics where finance or operations teams still rely on Excel reports
- Clinics with payer claim complexity
- Clinics with multiple departments, doctors, or branches

Avoid starting with the biggest enterprise hospital groups unless there is a warm relationship. Large hospitals create long security, procurement, and integration cycles.

Start with mid-size private clinics or specialty groups where the owner, CFO, or operations leader can approve a paid pilot quickly.

## 7. Buyer Personas

### CFO or Finance Director

Main pain:

- rejected claims
- delayed collections
- unpaid balances
- payer performance
- weak month-end visibility

Best module:

- Revenue Cycle Intelligence

### CEO or Clinic Owner

Main pain:

- poor visibility across departments
- revenue leakage
- growth decisions based on incomplete reports
- campaign performance uncertainty

Best modules:

- Revenue Cycle
- Marketing and Acquisition
- Patient Flow

### Operations Manager or COO

Main pain:

- long waiting times
- no-shows
- underused providers
- overloaded departments

Best module:

- Patient Flow Intelligence

### Medical Director or Quality Manager

Main pain:

- quality indicators
- compliance reporting workflows
- incident tracking
- follow-up gaps

Best module:

- Clinical Quality Intelligence

### HR Director

Main pain:

- overtime
- underutilized staff
- absence patterns
- productivity visibility

Best module:

- Workforce Intelligence

### Clinical Director or Insurance Team

Main pain:

- chronic disease follow-up
- risk cohorts
- missed reviews
- insurance program performance

Best module:

- Chronic Disease Intelligence

## 8. The Six Intelligence Modules

### 8.1 Revenue Cycle Intelligence

Status: Pilot-ready / first implementation  
Primary buyer: CFO, finance manager, revenue cycle manager

Tracks:

- gross revenue
- net collected revenue
- claims submitted
- claims rejected
- rejection rate
- collection rate
- average days to payment
- unpaid claims aging
- payer mix
- payer rejection trends
- department revenue
- doctor revenue
- rejection reasons

Core alerts:

- rejection rate spike
- unpaid claims over 45 days
- payer rejection concentration
- department revenue drop
- sudden collection slowdown

Why this module comes first:

- strongest ROI
- easiest buyer conversation
- directly tied to money
- can work from billing exports before deeper integrations
- can often avoid patient-identifiable data in the pilot

### 8.2 Marketing and Acquisition Intelligence

Status: Roadmap / demo dashboard  
Primary buyer: CEO, marketing manager, growth lead

Tracks:

- leads by channel
- booked appointments
- attended visits
- conversion rate
- patient acquisition cost
- campaign spend
- campaign ROI
- specialty demand
- no-show rate by campaign

Core alerts:

- high spend with low appointment conversion
- rising campaign no-show rate
- specialty demand spike
- source-to-revenue drop

### 8.3 Patient Flow Intelligence

Status: Coming next after Revenue Cycle  
Primary buyer: operations manager, clinic manager, COO

Tracks:

- appointment volume
- waiting time
- no-show rate
- provider utilization
- room utilization
- walk-in volume
- peak hours
- bottlenecks by department

Core alerts:

- waiting time above target
- high no-show specialty
- underutilized provider
- peak-hour overload

### 8.4 Clinical Quality Intelligence

Status: Roadmap / demo dashboard  
Primary buyer: medical director, quality manager

Tracks:

- quality score
- incidents by category
- documentation completion
- follow-up compliance
- readmission signals where data is available
- open quality actions
- performance against internal targets

Core alerts:

- indicator below target
- incident trend increase
- overdue quality action
- documentation gap

Compliance language must stay careful. Use "designed around reporting workflows." Do not claim certification, official approval, or guaranteed compliance.

### 8.5 Workforce Intelligence

Status: Roadmap / demo dashboard  
Primary buyer: HR director, operations leader

Tracks:

- active staff
- scheduled hours
- worked hours
- overtime
- absence rate
- utilization by role
- patient load per provider
- revenue per provider
- productivity by department

Core alerts:

- overtime spike
- department understaffing
- low utilization
- absence pattern

### 8.6 Chronic Disease Intelligence

Status: Roadmap / demo dashboard  
Primary buyer: clinical director, insurance team, chronic care manager

Tracks:

- patient cohorts
- condition groups
- follow-up adherence
- high-risk patients
- missed follow-ups
- controlled cases
- program outcome trends
- insurance program performance

Core alerts:

- missed follow-up spike
- high-risk cohort increase
- adherence below target
- program performance drop

## 9. Public Website Scope

The first public website should be the platform shell. It should sell HealthVision as a 6-module SaaS platform, while clearly saying that Revenue Cycle is the first pilot-ready implementation.

### Page 1: Home

Route:

```text
/
```

Headline:

```text
Automated intelligence for Gulf healthcare operators.
```

Subheadline:

```text
HealthVision connects financial, operational, clinical, marketing, workforce, and chronic disease data into one secure monitoring platform, so clinics and hospitals can act before performance problems become month-end surprises.
```

Primary CTA:

```text
Book a Demo
```

Secondary CTA:

```text
Explore Modules
```

Sections:

- problem
- platform overview
- six intelligence modules
- automation workflow
- 30-day Revenue Cycle pilot
- security and trust
- footer

### Page 2: Intelligence Modules

Route:

```text
/modules
```

Title:

```text
6 Intelligence Modules for Gulf Healthcare
```

Show all six modules with:

- module name
- what it tracks
- buyer
- status
- call to action

Statuses:

- Revenue Cycle: Pilot-ready
- Patient Flow: Coming next
- Marketing and Acquisition: Roadmap
- Clinical Quality: Roadmap
- Workforce: Roadmap
- Chronic Disease: Roadmap

### Page 3: Automation

Route:

```text
/automation
```

Title:

```text
From fragmented exports to automated intelligence.
```

Workflow:

1. Book a discovery call
2. Share sample exports or system details
3. HealthVision maps your data fields
4. Automated sync is configured
5. Dashboards and alerts refresh continuously
6. Leaders monitor performance from one portal

Supported connection paths:

- secure CSV/XLSX upload
- scheduled export ingestion
- SFTP
- API or database connector for advanced clients
- private/on-prem connector for enterprise clients

Do not promise "live in 48 hours." Use:

```text
Demo access can be prepared quickly. Pilot setup depends on data access, export quality, and system complexity.
```

### Page 4: Security and Trust

Route:

```text
/security
```

Title:

```text
Built for secure healthcare data workflows.
```

Include:

- role-based access
- organization-level data isolation
- secure upload/SFTP/API options
- de-identified data support for pilots
- audit logs planned
- private deployment option for enterprise clients
- no patient names required for the first Revenue Cycle pilot when using de-identified exports

Compliance language:

```text
Designed around Gulf healthcare reporting needs, including JAWDA, CBAHI, JCI, DHA, and payer-network performance workflows.
```

Do not claim certification, official partnership, approval, or compliance guarantee.

### Page 5: Contact / Book Demo

Route:

```text
/contact
```

Title:

```text
Book a HealthVision Demo
```

Form fields:

- name
- clinic or hospital
- country
- role
- email
- WhatsApp
- interested module
- current HIS or billing system
- main challenge
- message

CTA:

```text
Request Demo
```

Contact:

```text
Email: omar@healthvision.io
WhatsApp: +971 XX XXX XXXX
```

## 10. SaaS App Scope

The SaaS app should be separate from the public marketing site.

Suggested routes:

```text
/app
/app/revenue-cycle
/app/marketing
/app/patient-flow
/app/clinical-quality
/app/workforce
/app/chronic-disease
/app/data-sources
/app/settings
/login
```

Core app shell:

- sidebar navigation
- clinic or hospital account name
- module access badges
- top bar with date range
- last sync timestamp
- user menu placeholder
- alerts drawer or alert feed
- responsive dashboard layout

The app should show all six modules to communicate the platform vision. Revenue Cycle should be the deepest and most realistic module. The other five can start as polished demo dashboards with clear roadmap status.

## 11. Data Automation Strategy

Automation is the key product difference.

Start with the simplest reliable automation path:

### Level 1: Automated File Sync

The clinic exports CSV/XLSX from the HIS, billing system, ERP, CRM, or appointment system. HealthVision ingests it automatically through secure upload, scheduled export folder, or SFTP.

This is the best MVP path because it is cheap, realistic, and does not require deep enterprise integration at the beginning.

### Level 2: Read-Only API or Database Connector

For stronger clients, connect to:

- read-only SQL views
- HIS API
- billing API
- CRM API
- FHIR/HL7 interface where available
- appointment system API

Use VPN, IP allowlisting, service credentials, and least-privilege access.

### Level 3: Private or On-Prem Connector

For enterprise clients, install a small connector inside the client network. It reads approved local data sources and pushes only required fields or aggregated data to HealthVision.

This is not needed for the first MVP, but it should be part of the enterprise roadmap.

## 12. Data Pipeline

The pipeline should work like this:

```text
Source export or connector
-> raw data storage
-> validation
-> mapping
-> normalization
-> canonical tables
-> KPI snapshots
-> dashboards
-> alert rules
```

Required pipeline features:

- file upload
- scheduled sync
- sync run logging
- row counts
- failed row tracking
- duplicate detection
- missing column detection
- invalid date detection
- payer name normalization
- department mapping
- doctor/provider mapping
- data quality score
- alert generation

## 13. Suggested Technical Architecture

Recommended MVP stack:

- Next.js
- TypeScript
- Tailwind CSS
- Postgres
- Supabase for fast MVP backend, auth, database, storage, and row-level security
- Recharts, ECharts, or another native charting library
- scheduled jobs for ingestion
- server-side API routes or backend functions

Possible enterprise stack later:

- AWS
- RDS Postgres
- ECS or Lambda
- S3
- CloudWatch
- VPC/network controls
- private deployment options

Do not overbuild enterprise infrastructure before the first paid pilot.

## 14. Suggested Data Model

Core multi-tenant tables:

- organizations
- users
- organization_members
- roles
- subscriptions
- module_access
- data_sources
- sync_runs
- data_quality_checks
- alerts
- audit_events

Revenue Cycle tables:

- raw_revenue_files
- raw_claims
- raw_invoices
- fact_claims
- fact_payments
- fact_revenue
- dim_payer
- dim_department
- dim_doctor
- kpi_snapshots_revenue

Marketing tables:

- campaigns
- leads
- appointments_from_campaigns
- campaign_spend
- campaign_kpi_snapshots

Patient Flow tables:

- appointments
- visits
- providers
- rooms
- patient_flow_snapshots

Clinical Quality tables:

- quality_indicators
- incidents
- follow_up_actions
- quality_snapshots

Workforce tables:

- staff
- schedules
- attendance
- workforce_snapshots

Chronic Disease tables:

- cohorts
- cohort_members
- follow_ups
- risk_scores
- chronic_disease_snapshots

Important:

Every data table must include an organization_id or tenant_id for data isolation.

## 15. Access Control

Roles:

- Owner
- Admin
- Analyst
- Viewer

Module access should be paid and permissioned separately.

Example:

```text
Client A pays for Revenue Cycle only.
Client B pays for Revenue Cycle and Patient Flow.
Client C pays for the full suite.
```

Users should only see:

- their organization
- their allowed modules
- their allowed dashboards
- their allowed exports

## 16. Security and Compliance Position

HealthVision must sound serious without making false legal claims.

Use:

- secure healthcare data workflows
- de-identified pilot support
- role-based access
- tenant-level data isolation
- audit logs
- secure upload and SFTP
- private deployment option for enterprise
- designed around Gulf healthcare reporting workflows

Avoid:

- "100% compliant"
- "certified"
- "officially approved"
- "trusted by CFOs" unless real
- "your data never leaves your network" unless the deployment truly works that way
- "real time" unless the integration truly supports it

For the first Revenue Cycle pilot, aim to use de-identified billing exports whenever possible. Patient names are not required for the MVP.

## 17. Pricing and Packaging

Do not sell one-time dashboard files as the core business.

Sell SaaS subscription plus setup.

Suggested initial pricing:

### Revenue Cycle Pilot

```text
30-day Revenue Cycle Automation Pilot
Setup: $1,500
Then: $499/month if retained
```

### Starter

```text
$499/month
1 module
daily automated sync
standard dashboard
email support
```

### Growth

```text
$1,499/month
2-3 modules
hourly or scheduled sync
alerts
data quality checks
admin support
```

### Enterprise

```text
Custom pricing
full suite
advanced connectors
private deployment option
SLA
custom KPI definitions
```

Setup fees should increase with integration complexity.

## 18. Sales Process

The sales process should match SaaS, not file delivery.

Recommended flow:

1. Buyer visits website
2. Buyer books demo or audit
3. Discovery call identifies main pain
4. Client shares sample export or system details
5. HealthVision prepares demo or data audit
6. Pilot proposal is sent
7. Client pays setup fee
8. Data mapping and automated sync are configured
9. Client uses pilot dashboard for 30 days
10. Pilot converts into subscription

The first sales offer:

```text
30-Day Revenue Cycle Automation Pilot
```

The first sales question:

```text
Can we review one sample billing or claims export and show where visibility is currently missing?
```

## 19. Demo Data Rules

Use synthetic demo data only.

Acceptable Gulf terms:

- Daman
- Bupa Arabia
- Tawuniya
- AXA Gulf
- DHA
- CBAHI
- JAWDA
- JCI
- UAE
- KSA
- Qatar
- Bahrain

Do not use:

- real patient names
- real hospital data
- real clinic logos
- fake client logos
- official certification marks without permission
- fake testimonials

If metrics are invented, label them as demo data.

## 20. Design Direction

Brand style:

- premium SaaS
- serious healthcare operations product
- clean and minimal
- executive but clearly software
- not a clinic website
- not a generic agency landing page

Colors:

- navy: #003366
- gold: #C8A800
- white: #FFFFFF
- dark text: #333333
- light gray: #F5F5F5

Avoid:

- gradients
- random doctor stock photos
- fake hospital imagery
- oversized marketing fluff
- decorative dashboards that do not look usable

Use:

- dashboard cards
- tables
- alert feeds
- sync status
- module access badges
- workflow diagrams
- charts
- data quality panels

## 21. Build Roadmap

### Phase 1: Core Website

Build:

- public marketing site
- module catalog
- automation page
- security/trust page
- demo request form
- login placeholder

Goal:

Communicate the full 6-module platform and generate demo calls.

### Phase 2: SaaS App Shell

Build:

- login UI placeholder
- app layout
- sidebar
- top bar
- clinic or hospital account name
- six module routes
- module access states
- demo workspace label

Goal:

Make HealthVision feel like a real software platform.

### Phase 3: Six Demo Dashboards

Build:

- overview dashboard
- revenue cycle dashboard
- marketing dashboard
- patient flow dashboard
- clinical quality dashboard
- workforce dashboard
- chronic disease dashboard
- synthetic data
- charts, tables, alerts, filters

Goal:

Show the complete platform vision.

### Phase 4: Revenue Cycle Real MVP

Build:

- file upload
- CSV/XLSX parser
- data mapping
- validation
- normalized revenue tables
- sync run logging
- revenue KPI snapshots
- revenue alerts

Goal:

Make Revenue Cycle usable for a paid pilot.

### Phase 5: First Paid Pilot

Do:

- onboard one clinic
- use de-identified billing exports if possible
- configure mapping manually if needed
- produce automated Revenue Cycle dashboard
- collect user feedback
- measure pilot value

Goal:

Convert pilot into monthly subscription.

### Phase 6: Expand Modules

After Revenue Cycle proves value:

1. Patient Flow
2. Marketing and Acquisition
3. Workforce
4. Clinical Quality
5. Chronic Disease

Do not build deep integrations for all modules before validating the first module.

## 22. 90-Day Execution Timeline

### Week 1

- finalize brand and messaging
- build public website
- create module catalog
- create demo request flow

### Week 2

- build SaaS app shell
- create app navigation
- create module routes
- create shared dashboard components

### Week 3

- build all six demo dashboard screens
- create realistic synthetic data
- build alerts, KPI cards, charts, and tables

### Week 4

- define Revenue Cycle data schema
- create canonical import template
- create sample Gulf billing data
- build upload prototype

### Week 5

- build mapping and validation flow
- handle missing columns, invalid dates, duplicates, and unmapped payers

### Week 6

- build Revenue Cycle KPI engine
- calculate revenue, collections, rejection rates, payer mix, aging, and department performance

### Week 7

- build Revenue Cycle alert rules
- add sync run history
- add data quality panel

### Week 8

- polish demo workspace
- prepare sales demo
- create pilot proposal
- create onboarding checklist

### Weeks 9-10

- find and onboard first pilot clinic
- process real sample export
- adapt mapping
- refine dashboard around buyer feedback

### Weeks 11-12

- harden the Revenue Cycle pilot
- document setup process
- convert pilot to monthly subscription
- prepare second pilot

## 23. Success Metrics

Product metrics:

- sync success rate
- rows processed per sync
- failed rows
- data quality score
- dashboard load time
- alert accuracy
- time from export to dashboard update

Business metrics:

- demo requests
- discovery calls booked
- sample exports received
- pilot proposals sent
- pilots closed
- pilot-to-subscription conversion
- monthly recurring revenue
- churn risk signals

Revenue Cycle pilot metrics:

- rejection rate visibility
- unpaid claims identified
- payer concentration found
- aging claims surfaced
- time saved from manual reporting
- number of actionable alerts generated

## 24. Key Risks and Mitigations

### Risk: Overbuilding before validation

Mitigation:

Build all six modules as demo surfaces, but make only Revenue Cycle pilot-ready first.

### Risk: Client data is messy

Mitigation:

Build mapping, validation, error logs, and data quality checks early.

### Risk: Integration complexity slows sales

Mitigation:

Start with CSV/XLSX scheduled exports and SFTP before API or on-prem connectors.

### Risk: Compliance claims create liability

Mitigation:

Use careful language. Avoid certification claims. Start with de-identified pilot data where possible.

### Risk: Website sounds like only one dashboard

Mitigation:

Website sells the full 6-module platform. Revenue Cycle is positioned as the first pilot.

### Risk: Website sounds like vaporware

Mitigation:

Show clear module statuses: Pilot-ready, Coming next, Roadmap.

## 25. Claude Code Build Rules

When using Claude Code or any AI coding agent, enforce these rules:

- Inspect the existing project before editing.
- Use the existing stack if one exists.
- If starting from scratch, use Next.js, TypeScript, and Tailwind.
- Build native dashboards, not Power BI iframes.
- Use reusable components.
- Use synthetic data only.
- Clearly label demo data.
- Do not create fake client logos or testimonials.
- Do not claim official compliance or certification.
- Run lint/build/tests after implementation.
- Fix errors before reporting completion.
- Keep the design premium, clean, and software-first.
- Keep HealthVision positioned as a full SaaS platform.
- Keep Revenue Cycle as the first pilot-ready module.

## 26. Immediate Next Steps

1. Build the core public website.
2. Build the SaaS app shell.
3. Build six demo module dashboards.
4. Build Revenue Cycle upload and mapping.
5. Build Revenue Cycle KPI engine.
6. Build alerts and sync health.
7. Prepare the 30-day pilot offer.
8. Get one real clinic sample export.
9. Convert the first pilot into recurring subscription.

## 27. Final Strategic Rule

HealthVision should always be described this way:

```text
HealthVision is a 6-module automated intelligence platform for Gulf healthcare operators.
Revenue Cycle is the first pilot-ready module because it proves the business value fastest.
```

That is the balance that keeps the product ambitious, credible, and buildable.
