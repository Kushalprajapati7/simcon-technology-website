# SIMCON Technology Pvt. Ltd. - Content Review & Fact Audit (Step 1)

> **Status:** Draft for approval. **No application code has been edited.**
> **Only fact source:** `_handover/PROFILE_CONTENT.md` (`Small_Profile_Simcon.pdf`, 36 pages).
> **Menu & service-list structure source:** `Website_Prototype.docx`.
> **Confirmed by user:** Central phone `+91 90999 81808`. Website `www.simcon.co.in` (PDF footer prints `www.simcon.com` in error).
> **Key role correction:** Mr. Vinesh Maheshwari is **Chairman** only. Dr. Kalpana Maheshwari is **Managing Director**.
> **PDF typos fixed in proposed copy:** `Sofware` -> `Software` (p. 11), `Intigrity` -> `Integrity` (p. 21), `Empanelements` -> `Empanelments` (p. 2).

---

## Menu Structure Alignment (`Website_Prototype.docx`)

`Website_Prototype.docx` specifies these top-level items:
1. **About Us**: Brief (Why SIMCON, Vision, Mission, Core Values, journey digits), Our Team, NABL Accreditations, Approvals and Empanelment.
2. **Our Services**:
   - Geotechnical Services (Soil Laboratory Testing: 14 tests, Rock Laboratory Testing: 13 tests, Advanced Field Testing: 13 tests)
   - Geophysical Survey (10 methods)
   - NDT and Structural Integrity Assessment (8 tests + Structural Health Assessment)
   - Material Testing Services (Cementitious: 10, Aggregate: 15, Bituminous: 19, Masonry: 14, Concrete: 15, Steel/Metals/Weld: 14, Chemical Testing: 6 matrices / 17 parameters)
3. **Our Projects** (`Major Projects: Page 23, 24, 32, 33` — note in doc: *"More will be added and will provide details soon"*)
4. **Our Clients** (Our Reach, Clients' logos)
5. **Careers**
6. **Contact Us**
7. **Enquire Now**
8. **Find a test (Search Bar)** — from the ~150 test list.

*(Note: `/expertise` and `/insights` are not top-level menu items in `Website_Prototype.docx`. `/expertise` maps to PDF p. 17. All 3 articles on `/insights` are absent from the PDF and are flagged below.)*

---

## Part 1: Current vs. Proposed Copy

*Conventions in Proposed Text:*
- Plain Indian-English business writing with short sentences.
- Eyebrow labels above headings are marked `[REMOVE LABEL]` where they repeat or decorate the heading.
- Test names, IS/ASTM/IRC codes (flagged separately in Part 2 for client verification), Vision, Mission, Chairman's Message, Core Values, and certificate details are preserved.
- `|` inside table cells is escaped as `\|` where needed.
- Where the PDF gives no facts for a block, Proposed Text says `[REMOVE]` or `[CLIENT TO SUPPLY]`.

| Page / File | Current Text | Proposed Text | PDF Page |
|---|---|---|---|
| **SEO / `src/data/seo.ts`** | `/` title: `SIMCON Technology \| Engineering the Ground Beneath Every Decision` | `SIMCON Technology \| Geotechnical, Geophysical, NDT & Material Testing` | pp. 1, 10 |
| **SEO / `src/data/seo.ts`** | `/` desc: `NABL-accredited geotechnical investigation, testing and engineering services for complex infrastructure across India. 18+ years of technical excellence.` | `NABL-accredited geotechnical, geophysical, NDT and material testing labs in Gandhidham, Ahmedabad and Lucknow, with an office in Indore.` | pp. 1, 8, 35, 36 |
| **SEO / `src/data/seo.ts`** | `/about` title: `About SIMCON Technology \| 18+ Years of Technical Excellence` | `About SIMCON Technology \| Testing Labs Since 2008` | pp. 4, 35 |
| **SEO / `src/data/seo.ts`** | `/about` desc: `Learn about SIMCON's history since 2008, leadership, core values of integrity and excellence, organizational structure, and NABL facilities.` | `Company profile of SIMCON Technology Pvt. Ltd., established in 2008: vision, mission, core values, team and NABL labs in Gandhidham, Ahmedabad and Lucknow.` | pp. 3–8, 35 |
| **SEO / `src/data/seo.ts`** | `/about/team` title: `Our Team & Executive Leadership \| SIMCON Technology` | `Our Team & Leadership \| SIMCON Technology` | pp. 5–7 |
| **SEO / `src/data/seo.ts`** | `/about/team` desc: `Meet SIMCON's Chairman, Managing Director, branch leadership, technical advisors, and 125+ specialist engineering team across India.` | `Meet Chairman Mr. Vinesh Maheshwari, Managing Director Dr. Kalpana Maheshwari, branch incharges, technical advisors and our team of 125+ people.` | pp. 5–7 |
| **SEO / `src/data/seo.ts`** | `/services` title: `Engineering & Testing Services \| SIMCON Technology` | `Geotechnical, Geophysical, NDT & Material Testing Services \| SIMCON Technology` | pp. 10–30 |
| **SEO / `src/data/seo.ts`** | `/services` desc: `Explore our 8 core disciplines: Geotechnical Investigation, Geophysics, Material Testing, Field Testing, NDT, and Structural Health Assessment.` | `Soil, rock and field geotechnical testing, geophysical surveys, NDT and construction material testing at Gandhidham, Ahmedabad, Lucknow and Indore.` | pp. 10–30, 35 |
| **SEO / `src/data/seo.ts` & `services.ts`** | `/services/geotechnical-services` title: `Geotechnical Services \| Soil, Rock & Field Testing \| SIMCON Technology` | `Geotechnical Services & Soil Testing in Gandhidham, Ahmedabad, Lucknow & Indore \| SIMCON` | pp. 11–16, 35 |
| **SEO / `src/data/seo.ts` & `services.ts`** | `/services/geophysical-survey` title: `Geophysical Survey Services \| MASW, ERT & GPR \| SIMCON Technology` | `Geophysical Survey Services (MASW, SRT, ERT, GPR) \| SIMCON Technology` | pp. 18–20 |
| **SEO / `src/data/seo.ts` & `services.ts`** | `/services/ndt-structural-integrity` title: `NDT & Structural Integrity Assessment \| SIMCON Technology` | `NDT & Structural Integrity Testing in Gandhidham, Ahmedabad & Lucknow \| SIMCON` | pp. 21–24, 35 |
| **SEO / `src/data/seo.ts` & `services.ts`** | `/services/material-testing-services` title: `Material Testing Services \| NABL Accredited \| SIMCON Technology` | `Material Testing Lab in Gandhidham, Ahmedabad & Lucknow \| SIMCON Technology` | pp. 25–30, 35 |
| **SEO / `src/data/seo.ts`** | `/expertise` title: `Technical Expertise & Numerical Modeling \| SIMCON Technology` | `Geotechnical Engineering & Design Software \| SIMCON Technology` | p. 17 |
| **SEO / `src/data/seo.ts`** | `/expertise` desc: `Deep foundation engineering, finite element modeling (PLAXIS 2D, LPILE), geotechnical earthquake engineering, and ground improvement design.` | `Shallow and deep foundations, earthquake engineering, retaining systems, geosynthetics and ground improvement using PLAXIS 2D, LPILE, StoneC and LIQSVS.` | p. 17 |
| **SEO / `src/data/seo.ts`** | `/accreditations` desc: `View ISO/IEC 17025:2017 NABL accreditation certificates for our Gandhidham (TC-5077), Ahmedabad (TC-9050), and Lucknow (TC-13273) laboratories.` | `ISO/IEC 17025:2017 NABL certificates and QR scope links for Gandhidham (TC-5077), Ahmedabad (TC-9050) and Lucknow (TC-13273).` | p. 8 |
| **SEO / `src/data/seo.ts`** | `/approvals` desc: `Approved and empaneled by NHAI, RVNL, MES, AUDA, Deendayal Port Authority, and state maritime boards for major infrastructure quality testing.` | `Approval and empanelment letters held by SIMCON Technology from NHAI, AAI, GMB, MES, EIL, NHSRCL, HPCL, WAPCOS, POWERGRID, GIDC and others.` | p. 31 |
| **SEO / `src/data/seo.ts`** | `/clients` desc: `Trusted by Indian Railways, NHSRCL, L&T, Adani Group, NTPC, AAI, Afcons, HCC, DP World, and premier EPC contractors.` | `Client organisations listed by SIMCON Technology across railways, highways, ports, energy, aviation, metros and construction.` | p. 34 |
| **SEO / `src/data/seo.ts`** | `/reach` desc: `Four strategic regional hubs in Gandhidham, Ahmedabad, Lucknow, and Indore with rapid nationwide field mobilization capabilities.` | `SIMCON offices and testing labs in Gandhidham (HQ), Ahmedabad, Lucknow and Indore, working across India.` | pp. 3, 35, 36 |
| **SEO / `src/data/seo.ts`** | `/projects` desc: `Explore 6,480+ completed projects across high-speed rail, metro networks, expressways, ports, energy parks, and industrial complexes.` | `6,480+ projects completed since 2008 across metro, bullet train, railway, aviation and power plant assignments.` | pp. 4, 23, 24, 32, 33, 35 |
| **SEO / `src/data/seo.ts`** | `/careers` desc: `Join an engineering organization guided by IIT/NIT professionals. Explore openings in geotechnical analysis, geophysics, and material testing.` | `Contact SIMCON Technology for roles in geotechnical, geophysical, field testing and material testing teams.` | pp. 3, 7 |
| **SEO / `src/data/seo.ts`** | `/contact` desc: `Contact our geotechnical specialists and testing laboratories in Gandhidham, Ahmedabad, Lucknow, and Indore for technical enquiries.` | `Addresses, phone numbers and emails for SIMCON offices in Gandhidham, Ahmedabad, Lucknow and Indore.` | p. 36 |
| **Header (`Header.tsx`)** | About card 1 copy: `Evidence-based geotechnical engineering, testing integrity, and institutional growth since 2008.` | `Company history since 2008, why clients choose SIMCON, vision, mission and core values.` | pp. 3, 4 |
| **Header (`Header.tsx`)** | About card 1 link: `Why Simcon (Evidence-Based)` | `Why SIMCON` | p. 3 |
| **Header (`Header.tsx`)** | About card 1 link: `Director's Commitment` | `Chairman's Message` | p. 6 |
| **Header (`Header.tsx`)** | About card 2 eyebrow: `Technical Council` | `[REMOVE LABEL]` | none |
| **Header (`Header.tsx`)** | About card 2 copy: `Senior project directors, IIT/NIT emeritus advisors, and 18 certified laboratory specialists.` | `Chairman, Managing Director, four branch incharges, three technical advisors and section teams.` | pp. 6, 7 |
| **Header (`Header.tsx`)** | About card 2 link: `Chairman's Message & MD` | `Chairman and Managing Director` | p. 6 |
| **Header (`Header.tsx`)** | About card 2 link: `IIT/NIT Advisory Council` | `Technical Advisors` | p. 6 |
| **Header (`Header.tsx`)** | About card 2 link: `18 Specialists Directory` | `Our Team` | p. 7 |
| **Header (`Header.tsx`)** | About card 3 copy: `NABL accredited testing facilities operating across 581 standard parameters.` | `ISO/IEC 17025:2017 accredited labs covering 581 NABL parameters.` | pp. 3, 8 |
| **Header (`Header.tsx`)** | About card 3 link: `3 Central Testing Labs` | `Three NABL Labs` | pp. 8, 35 |
| **Header (`Header.tsx`)** | About card 3 link: `Quality & Traceability Audits` | `[REMOVE]` | none |
| **Header (`Header.tsx`)** | About card 4 eyebrow: `Government & Defense` | `[REMOVE LABEL]` | none |
| **Header (`Header.tsx`)** | About card 4 copy: `Empanelled with NHAI, RVNL, MES, CPWD, Indian Railways, and major national authorities.` | `Approval and empanelment letters shown in the company profile.` | p. 31 |
| **Header (`Header.tsx`)** | About card 4 link: `NHAI & RVNL Empanelment` | `Approval Letters` | p. 31 |
| **Header (`Header.tsx`)** | About card 4 link: `MES & CPWD Defense Approvals` | `[REMOVE]` (CPWD is on p. 34 as a client, not on p. 31) | p. 31, 34 |
| **Header (`Header.tsx`)** | About card 4 link: `PSU & Corporate Approvals` | `[REMOVE]` | p. 31 |
| **Header (`Header.tsx`)** | About top-right link: `Discover Simcon's 18-Year Legacy` | `About SIMCON` | p. 4 |
| **Header (`Header.tsx`)** | Services left link: `Full Catalog (581 Tests)` | `All Services` | p. 10 |
| **Header (`Header.tsx`)** | Geotech card headline: `Subsurface Certainty For High-Stakes Projects` | `Geotechnical Services` | p. 11 |
| **Header (`Header.tsx`)** | Geotech card copy: `Equipped with hydraulic diamond coring rigs and automated triaxial shear testing ensuring reliable foundation design.` | `Soil laboratory testing, rock laboratory testing, field testing and foundation engineering solutions.` | pp. 11–15 |
| **Header (`Header.tsx`)** | Geotech footer stat: `NABL ACCREDITED • PAN-INDIA RIGS` | `NABL Accredited. Working Pan India.` | pp. 3, 11 |
| **Header (`Header.tsx`)** | Geotech tagline: `Subsurface soil mechanics, rock geomechanics, and advanced in-situ foundation penetration testing.` | `Soil lab testing, rock lab testing and field testing for foundations.` | pp. 11–15 |
| **Header (`Header.tsx`)** | Geophys subservice 3 & 4: `Crosshole & Downhole Seismic Tests (CHST/DHT)` and `Downhole Seismic Test (DHT)` | Keep separate as PDF lists: `Crosshole Seismic Test (CHST)` and `Downhole Seismic Test (DHT)` | p. 19 |
| **Header (`Header.tsx`)** | Geophys card headline: `Continuous Non-Invasive Subsurface Imaging` | `Geophysical Survey` | p. 18 |
| **Header (`Header.tsx`)** | Geophys card copy: `Profile subsurface stratigraphy, detect buried cavities, evaluate bedrock rippability, and map utilities without disturbance.` | `Ten seismic, electrical, radar and thermal survey methods for subsurface investigation.` | pp. 18–20 |
| **Header (`Header.tsx`)** | Geophys footer stat: `10 METHODS • RAPID MOBILIZATION` | `10 Survey Methods` | p. 19 |
| **Header (`Header.tsx`)** | NDT subservice: `Span & Bridge Proof Load Testing` | `Span / Bridge Load Test` | p. 22; DOCX |
| **Header (`Header.tsx`)** | NDT card headline: `Acoustic & Ultrasonic Structural Diagnostics` | `NDT and Structural Integrity` | p. 21 |
| **Header (`Header.tsx`)** | NDT card copy: `Objective diagnostics on highway bridges, metro stations, deep piles, and industrial plants using calibrated sensors.` | `Pile integrity, sonic logging, concrete NDT, bridge load tests and structural health assessment.` | pp. 21–24 |
| **Header (`Header.tsx`)** | NDT footer stat: `IS, ASTM & IRC COMPLIANT • NABL CERTIFIED` | `NABL Accredited` | p. 21 |
| **Header (`Header.tsx`)** | Material card headline: `One Central Lab. 581+ Testing Parameters.` | `Material Testing Services` | p. 25 |
| **Header (`Header.tsx`)** | Material card copy: `State-of-the-art central testing facilities equipped with automated compression frames, servo UTMs, and chemical assaying.` | `Physical, mechanical and chemical testing for cement, aggregates, bitumen, masonry, concrete, steel and water.` | pp. 25–30 |
| **Header (`Header.tsx`)** | Material footer stat: `581+ PARAMETERS • ISO/IEC 17025` | `ISO/IEC 17025:2017 Accredited` | pp. 8, 25 |
| **Header (`Header.tsx`)** | Clients top link: `View All 79+ Corporate & Government Partners` | `View All Clients` | p. 34 |
| **Header (`Header.tsx`)** | Clients card 1 copy: `Central testing facilities and nationwide field deployment rigs delivering rapid sample turnaround.` | `Head office in Gandhidham with branches in Ahmedabad, Lucknow and Indore.` | pp. 35, 36 |
| **Header (`Header.tsx`)** | Clients card 1 link: `24-48h Specimen Logistics` | `[REMOVE]` | none |
| **Header (`Header.tsx`)** | Clients card 2 copy: `Direct statutory approvals and empanelments with ministries, railways, defense, and top developers.` | `Client organisations across government, PSU, transit, port and power sectors.` | p. 34 |
| **Header (`Header.tsx`)** | Mobile drawer: `Company Overview (18-Year Legacy)` | `About Us` | p. 4 |
| **Header (`Header.tsx`)** | Mobile drawer: `• Who We Are & 18-Year History` / `• Director's Commitment` | `• Company Overview` / `• Chairman's Message` | pp. 4, 6 |
| **Header (`Header.tsx`)** | Mobile drawer: `• 3 Permanent Testing Laboratories` | `• Three NABL Labs` | pp. 8, 35 |
| **Header (`Header.tsx`)** | Mobile drawer: `• MES & CPWD Defense Approvals` | `[REMOVE]` (keep `Approvals & Empanelment`) | p. 31 |
| **Header (`Header.tsx`)** | Mobile drawer: `79+ Corporate & PSU Partners` | `Our Clients` | p. 34 |
| **Header (`Header.tsx`)** | Mega-menu logo tile: `CPWD` | Kept in Clients list (p. 34 client logo, NOT an approval) | p. 34 |
| **Footer (`Footer.tsx`)** | Action bar eyebrow: `Technical Consultation & Rapid Scoping` | `[REMOVE LABEL]` | none |
| **Footer (`Footer.tsx`)** | Action bar heading: `Planning an Infrastructure Project or Testing Campaign?` | `Discuss Your Testing Requirement` | p. 36 |
| **Footer (`Footer.tsx`)** | Action bar copy: `Connect directly with our senior geotechnical engineers and accredited laboratory directors for rapid mobilization across India.` | `Call +91 90999 81808 or send your requirement to any of our four offices.` | p. 36; user confirmed |
| **Footer (`Footer.tsx`)** | Brand copy: `National geotechnical engineering consultancy delivering precision ground investigations, 581 NABL-accredited laboratory diagnostics, and evidence-based geotechnical recommendations for complex infrastructure projects across India.` | `Geotechnical investigation, geophysical survey, NDT and material testing services across India. Established in 2008.` | pp. 1, 3, 4 |
| **Footer (`Footer.tsx`)** | Empanelment line: `Approved Testing Consultant: NHAI • RVNL • MES • CPWD • AUDA` | `Approval letters on file: NHAI, AAI, GMB, MES, EIL, NHSRCL and others.` *(Removes AUDA and CPWD)* | p. 31 |
| **Footer (`Footer.tsx`)** | Operations hours: `Mon – Sat: 9:00 – 19:00` | `[CLIENT TO SUPPLY / REMOVE]` | none |
| **Footer (`Footer.tsx`)** | Regional Hubs eyebrow: `NATIONAL FOOTPRINT & LABORATORIES` | `[REMOVE LABEL]` | none |
| **Footer (`Footer.tsx`)** | Regional Hubs heading: `Regional Operating Hubs & Accredited Testing Facilities` | `Offices and Laboratories` | pp. 35, 36 |
| **Footer (`Footer.tsx`)** | Right tag: `4 Strategic Locations • Multi-Rig Field Mobilization` | `4 Offices` | pp. 35, 36 |
| **Footer (`Footer.tsx`)** | Legal bar: `Foundational Est. 2008 / Inc. 2024` | `Established 2008. Incorporated 2024.` | pp. 4, 9 |
| **Footer (`Footer.tsx`)** | Phone / Email / Website | `+91 90999 81808` / `info@simcon.co.in` / `www.simcon.co.in` | p. 36; user confirmed |
| **RibbonSteps (`RibbonSteps.tsx`)** | Step 1: `4 Strategic Hubs` / `Corporate HQ in Gandhidham with regional operating hubs in Ahmedabad, Lucknow, and Indore.` | `4 Offices` / `Head office in Gandhidham, with branches in Ahmedabad, Lucknow and Indore.` | pp. 35, 36 |
| **RibbonSteps (`RibbonSteps.tsx`)** | Step 2: `ISO/IEC 17025 accredited facilities validating over 581 chemical & geotechnical parameters.` | `ISO/IEC 17025:2017 labs covering 581 NABL parameters.` | pp. 3, 8 |
| **RibbonSteps (`RibbonSteps.tsx`)** | Step 4: `Immediate dispatch of heavy investigation rigs and certified field engineers within 48–72h.` | `Fast mobilization and timely deliverables across India.` | p. 3 |
| **IndiaMap (`IndiaMap.tsx`)** | Project pins (`MAHSR Bullet Train`, `Rishikesh Tunnel`, `Khavda Hybrid Park`, `Adani Korba Thermal`, `Hingoli Solar Park`, `Deendayal Port`, `Bhopal Metro`) | `[CLIENT TO SUPPLY]` Keep only `Adani Thermal Plant, Korba` (p. 24) and confirm all other site pin names before showing. | pp. 24, 35 |
| **IndiaMap (`IndiaMap.tsx`)** | Heading: `REGIONAL HUB — {CITY}` | `{CITY} OFFICE` | p. 36 |
| **Home / `HeroSection.tsx`** | `<h1>`: `ENGINEERING THE GROUND BENEATH EVERY DECISION.` | `Geotechnical, geophysical, NDT and material testing across India` | pp. 1, 3, 10 |
| **Home / `HeroSection.tsx`** | Body: `Geotechnical investigation, testing and engineering services for complex infrastructure. Backed by NABL-accredited central testing laboratories, IIT & NIT advisory rigor, and over 18 years of national project execution.` | `SIMCON Technology Pvt. Ltd. carries out soil, rock, field, geophysical, NDT and construction material testing from labs in Gandhidham, Ahmedabad and Lucknow.` | pp. 1, 8, 35 |
| **Home / `HeroSection.tsx`** | Button: `Explore Our Capabilities` | `View Services` | DOCX |
| **Home / `HeroStats.tsx`** | `18+` Years of Experience / `6,480+` Projects Completed / `125+` Team Members / `2,00,000+` Running Meters | Keep exact PDF figures (`6,480+`, `18+`, `125+`, `2,00,000+ Running meters`). | p. 4 |
| **Home / `WhySimcon.tsx`** | Eyebrow: `ENGINEERING INTEGRITY` | `[REMOVE LABEL]` | none |
| **Home / `WhySimcon.tsx`** | `<h2>`: `Engineering Decisions Built on Evidence.` | `Why SIMCON` | p. 3 |
| **Home / `WhySimcon.tsx`** | Subtitle: `At SIMCON Technology, we believe foundational decisions must be driven by verifiable technical facts and strict ethics – never by commercial pressure.` | `[REMOVE]` *(repeats heading and quote below)* | none |
| **Home / `WhySimcon.tsx`** | Left 1: `Modern Digitalized Testing Labs` / `Automated triaxial compression, digital consolidation, and servo-controlled UTM setups.` | `Modern digitalized soil and material testing laboratory` | p. 3 |
| **Home / `WhySimcon.tsx`** | Left 2: `NABL Accreditation (581 Parameters)` / `ISO/IEC 17025:2017 accredited laboratories in Gandhidham, Ahmedabad, and Lucknow.` | `NABL accreditation for 581 distinct parameters in Gandhidham, Ahmedabad and Lucknow.` | pp. 3, 8 |
| **Home / `WhySimcon.tsx`** | Left 3: `IIT & NIT Academic Guidance` / `Senior engineering decisions guided by doctorate advisors with deep research expertise in soil mechanics.` | `Built on strong ethical values, driven by young, tech-savvy talent guided by IIT and NIT professionals.` | p. 3 |
| **Home / `WhySimcon.tsx`** | Right 1: `Advanced Numerical Modeling` / `Full in-house modeling using PLAXIS 2D, LPILE, StoneC, and LIQSVS.` | `In-house design software: PLAXIS 2D, LPILE, StoneC and LIQSVS.` | pp. 3, 17 |
| **Home / `WhySimcon.tsx`** | Right 2: `Rapid Pan-India Mobilization` / `Four strategic regional hubs and owned drilling fleet.` | `Fast mobilization and working pan India from four offices.` | pp. 3, 35 |
| **Home / `WhySimcon.tsx`** | Right 3: `Rigorous Chain of Custody` / `Systematic undisturbed core sampling, electronic tracking, and verifiable reporting.` | `In-house facility for advanced laboratory and field testing.` | p. 3 |
| **Home / `WhySimcon.tsx`** | Quote box author: `Mr. Vinesh Maheshwari` / `Managing Director (B.Tech., MBA)` | `Mr. Vinesh Maheshwari` / `Chairman (B.Tech., MBA)` | p. 6 |
| **Home / `WhySimcon.tsx`** | Quote text: `Engineering decisions must be driven by facts, technical competence and ethics – not by commercial pressure.` | Exact PDF p. 6 sentence: `At SIMCON Technology, we believe engineering decisions must be driven by facts, technical competence and ethics & not by commercial pressure.` | p. 6 |
| **Home / `WhySimcon.tsx`** | Pill: `Evidence Driven` | `[REMOVE]` | none |
| **Home / `EngineeringFramework.tsx`** | Eyebrow: `METHODOLOGICAL RIGOR` | `[REMOVE LABEL]` | none |
| **Home / `EngineeringFramework.tsx`** | `<h2>`: `Investigate. Analyse. Design.` | `How We Work` *(PDF pp. 11 & 17 label the diagram `INVESTIGATE / ANALYSE / DESIGN`; keep those 3 phase names inside the cards, not as a slogan heading)* | pp. 11, 17 |
| **Home / `EngineeringFramework.tsx`** | Subtitle: `Our recurring engineering framework unites subsurface investigation, scientific numerical interpretation, and actionable engineering recommendations.` | `[REMOVE]` *(repeats heading)* | none |
| **Home / `EngineeringFramework.tsx`** | Phase 1–3 descriptions | Short plain descriptions tied to PDF pp. 11–17 (e.g. Phase 1: `Field testing, rock coring, geophysical surveys and laboratory testing.` Phase 2: `Data management and modelling with PLAXIS 2D, LPILE, StoneC and LIQSVS.` Phase 3: `Foundation, retaining wall, geosynthetic and ground improvement recommendations.`) | pp. 11, 17 |
| **Home / `ComprehensiveServices.tsx`** | Eyebrow: `INTEGRATED SOLUTIONS` | `[REMOVE LABEL]` | none |
| **Home / `ComprehensiveServices.tsx`** | `<h2>`: `Four Core Engineering Disciplines.` | `Our Services` | p. 10 |
| **Home / `ComprehensiveServices.tsx`** | Slide 01 desc: `...delivering verifiable ground parameters for heavy infrastructure.` | `Soil laboratory testing, rock laboratory testing and field testing for foundations.` | pp. 11–15 |
| **Home / `ComprehensiveServices.tsx`** | Slide 02 desc: `High-resolution non-invasive seismic imaging... without site disruption or excavation.` | `Seismic, electrical, radar and thermal surveys to study soil and rock below ground.` | pp. 18–20 |
| **Home / `ComprehensiveServices.tsx`** | Slide 03 desc: `Rigorous non-destructive testing... using calibrated digital instrumentation.` | `NDT, pile integrity testing, bridge load testing and structural health assessment.` | pp. 21–24 |
| **Home / `ComprehensiveServices.tsx`** | Slide 04 desc: `Central NABL ISO/IEC 17025 accredited laboratories validating 581+ parameters...` | `Physical, mechanical and chemical testing of cement, aggregates, bitumen, masonry, concrete, steel and water.` | pp. 25–30 |
| **Home / `ComprehensiveServices.tsx`** | Slide 04 `equipmentSpec`: `2000 kN Servo UTM · Auto Compressive Console · Spectrophotometer` | `Universal Testing Machine, Compression Testing Machine and chemical lab.` *(UTM capacity removed)* | pp. 25, 29, 30 |
| **Home / `FeaturedProject.tsx`** | Heading & body: `Mumbai–Ahmedabad High Speed Rail` (`pioneer Bullet Train`, `Sabarmati Hub and C6 Package`, `NHSRCL / L&T`, `Japanese Shinkansen Criteria`) | `[CLIENT TO SUPPLY]` Replace with verified PDF p. 24 feature (`Adani Thermal Plant, Korba`: Structural Health Assessment, Condition Assessment, Structural Integrity Review, Non Destructive Tests), or keep MAHSR only after client supplies confirmed scope and dates. | pp. 24, 31, 32 |
| **Home / `NablAccreditations.tsx`** | Eyebrow: `ISO/IEC 17025:2017 VALIDATED` | `[REMOVE LABEL]` | none |
| **Home / `NablAccreditations.tsx`** | `<h2>`: `NABL Accredited Testing Facilities.` | `NABL Accreditations` | p. 8 |
| **Home / `NablAccreditations.tsx`** | KPI: `581+ Distinct Parameters` | `581 Distinct Parameters` | p. 3 |
| **Home / `RecentProjectsPreview.tsx`** | Eyebrow: `PROJECT ARCHIVE` / `<h2>`: `Proven Track Record in Complex Ground.` | `[REMOVE LABEL]` / `Major Projects` | p. 2, DOCX |
| **Home / `FinancialGrowth.tsx`** | Eyebrow: `FINANCIAL INTEGRITY` | `[REMOVE LABEL]` | none |
| **Home / `FinancialGrowth.tsx`** | `<h2>`: `Financial Stability Built on Technical Trust.` | `Financial Growth` | p. 9 |
| **Home / `FinancialGrowth.tsx`** | Chart footer badge: `Zero Long-Term Debt` | `[REMOVE]` | none |
| **Home / `FinancialGrowth.tsx`** | Subtitle note: `* Baseline: ₹0.86 Cr (FY14) → Projected ₹18.01 Cr (FY26)` | `FY 2013-14 to FY 2022-23: Unique Engineering Services. FY 2024 onwards: SIMCON Technology Pvt. Ltd.` | p. 9 |
| **Home / `FinancialGrowth.tsx`** | Description | Keep exact PDF p. 9 intro text verbatim: `From a strong foundation to an expanding engineering enterprise, our journey reflects the trust of our clients, the commitment of our team and the value we deliver across every project.` | p. 9 |
| **Home / `OurReachSection.tsx`** | Eyebrow: `OPERATING REACH` / `<h2>`: `Strategic Regional Hubs. Pan-India Execution.` | `[REMOVE LABEL]` / `Our Reach` | p. 35 |
| **Home / `OurReachSection.tsx`** | Subtitle: `With permanent testing laboratories and hubs in Gandhidham, Ahmedabad, Lucknow, and Indore, we mobilize specialized crews to any site nationwide.` | `6,480+ projects completed since 2008 from offices in Gandhidham, Ahmedabad, Lucknow and Indore.` | p. 35 |
| **Home / `ClientLogoWall.tsx`** | Eyebrow: `CLIENT TRUST & REPUTATION` / `<h2>`: `Trusted by Premier Infrastructure Organizations.` | `[REMOVE LABEL]` / `Our Clients` | p. 34 |
| **Home / `CareersCallout.tsx`** | `<h3>`: `Build Your Engineering Career on Solid Ground.` | `Careers at SIMCON` | p. 7 |
| **Home / `CareersCallout.tsx`** | Body: `Join an established team of doctorates, postgraduates, and testing professionals working on India's most challenging transit and geotechnical projects.` | `Join our geotechnical, geophysical, field testing and material testing teams across four offices.` | pp. 5, 7, 35 |
| **Home / `FinalCTA.tsx`** | Eyebrow: `ENGINEERING CONSULTATION` / `<h2>`: `Let's Talk About Your Project.` | `[REMOVE LABEL]` / `Contact Us` | p. 36 |
| **Home / `FinalCTA.tsx`** | Body: `Whether planning deep foundation investigations, highway material testing, or non-destructive structural diagnostics, our engineering directors are ready to assist.` | `Call +91 90999 81808 or email info@simcon.co.in for testing and investigation enquiries.` | p. 36; user confirmed |
| **About (`/about`, `About.tsx`)** | Eyebrow: `COMPANY HISTORY` | `[REMOVE LABEL]` | none |
| **About (`/about`, `About.tsx`)** | `<h1>`: `18+ Years of Uncompromising Engineering Integrity.` | `Geotechnical and material testing since 2008` | pp. 1, 4 |
| **About (`/about`, `About.tsx`)** | Body para 1: `Founded in 2008 with a steadfast commitment to evidence-based geotechnical engineering...` | `Established in 2008. SIMCON has completed 6,480+ projects and over 2,00,000 running meters of drilling and testing across India.` | p. 4 |
| **About (`/about`, `About.tsx`)** | Body para 2: `In 2024, our operations corporatized into SIMCON Technology Pvt. Ltd., unifying our expansive testing capabilities under a single modern structure...` | `From 2013 to 2023, the firm operated as Unique Engineering Services. In 2024, it evolved into SIMCON Technology Pvt. Ltd.` | p. 9 |
| **About (`/about`, `About.tsx`)** | Ribbon item 1: `Evidence-Based Approach` / `Data-driven engineering solutions` | `NABL Accredited` / `581 distinct parameters` | p. 3 |
| **About (`/about`, `About.tsx`)** | Ribbon item 2: `Advanced Testing Capabilities` / `State-of-the-art infrastructure` | `In-House Labs and Field Testing` / `Gandhidham, Ahmedabad and Lucknow` | pp. 3, 8 |
| **About (`/about`, `About.tsx`)** | Vision heading: `Our Vision: The Preferred Partner in Technical Safety` | `Vision` *(keep Vision quote EXACTLY as PDF p. 4)* | p. 4 |
| **About (`/about`, `About.tsx`)** | Mission heading: `Our Mission: Empowering Clients to Build Durably` | `Mission` *(keep Mission quote EXACTLY as PDF p. 4)* | p. 4 |
| **About (`/about`, `FivePillarsSection.tsx` & `company.ts`)** | Core Values: `INTEGRITY` (`Evidence-Based`), `HUMANITY` (`People-Centered`), `COMMITMENT` (`Dedicated`, `rigorous standards`), `PROSPERITY` (`Value Creation`), `EXCELLENCE` (`Highest Standards`, em dash) | Keep exact PDF p. 3 text verbatim and remove the extra pill tags: `INTEGRITY`: `We act with honesty, transparency, and accountability.` / `HUMANITY`: `We lead with empathy, respect and care.` / `COMMITMENT`: `We stay dedicated to growth and client success.` / `PROSPERITY`: `We create sustainable growth and lasting value.` / `EXCELLENCE`: `We strive for the best in everything we do.` | p. 3 |
| **About (`/about`, `About.tsx`)** | Philosophy heading: `The SIMCON Philosophy: Engineering Without Compromise` / `Read Chairman's Full Address` | `Chairman's Message` / `Read Chairman's Message` | p. 6 |
| **About (`/about`, `About.tsx`)** | Philosophy author title: `Managing Director (B.Tech., MBA)` | `Chairman (B.Tech., MBA)` | p. 6 |
| **About (`/about`, `About.tsx`)** | Philosophy right pillar 1: `Zero Commercial Compromise` | `[REMOVE]` *(repeats quote)* | none |
| **About (`/about`, `About.tsx`)** | Philosophy right pillar 3: `Committed Timelines` / `Milestone-driven delivery for critical infrastructure networks.` | `Timely Deliverables` / `Fast mobilization and timely deliverables.` | p. 3 |
| **About (`/about`, `About.tsx`)** | Explore Card 03: `Approved testing consultant for NHAI, RVNL, MES, CPWD, AUDA, and key public sector undertakings.` | `Approval and empanelment letters listed in the company profile.` *(Removes CPWD and AUDA)* | p. 31 |
| **Team (`/about/team`, `team.ts` & `Team.tsx`)** | `CHAIRMAN_DETAILS.designation`: `Chairman & Managing Director` | `Chairman` | p. 6 |
| **Team (`/about/team`, `team.ts`)** | `CHAIRMAN_DETAILS.messageParagraphs[0]`: `...ethics — not by commercial pressure.` | Restore exact PDF p. 6 wording: `...ethics & not by commercial pressure.` *(and keep paragraphs 1–3 verbatim)* | p. 6 |
| **Team (`/about/team`, `team.ts`)** | `LEADERSHIP[0]` (Mr. Vinesh Maheshwari): `designation: "Chairman & Managing Director"`, `yearsWithSimcon: "18+ Years"`, `bioSnippet: "Founder & Chairman steering..."` | `designation: "Chairman"`, remove invented `bioSnippet` and unprinted tenure. | p. 6 |
| **Team (`/about/team`, `team.ts`)** | `LEADERSHIP[1]` (Dr. Kalpana Maheshwari): `yearsWithSimcon: "18+ Years"`, `bioSnippet: "Managing Director with deep academic..."` | Keep `designation: "Managing Director"`, `qualifications: "B.E., M.E., PhD"`; remove invented `bioSnippet` and unprinted tenure. | p. 6 |
| **Team (`/about/team`, `team.ts`)** | Branch incharges (Kunal Shah, Bhavesh Dodiya, Shiv Mishra, Shubham Sadh) `bioSnippet` | Remove invented `bioSnippet` text; keep name, photo and exact PDF designation (`Branch Incharge - Gandhidham`, etc.). | p. 6 |
| **Team (`/about/team`, `team.ts`)** | Technical advisors (Dr. Shailesh Gandhi, Dr. Kannan Iyer, Mr. Bharat Dhumania) `qualifications` & `bioSnippet` | Remove invented `qualifications` (`Ph.D. (Geotechnical Engineering)`, `Senior Civil & Material Specialist`) and `bioSnippet` unless client confirms. Keep name and exact PDF designation. | p. 6 |
| **Team (`/about/team`, `team.ts`)** | `ORG_STRUCTURE.breakdown` descriptions (`IIT/NIT research background...`, `M.Tech / M.E. geotechnical, structural, and highway specialists`, `B.Tech / B.E.`, `NABL-trained`, etc.) | Remove invented role descriptions; show count + exact PDF title (`03` Consultant Engineers, `03` Doctorates, `17` Postgraduate Engineers, `35` Graduate Engineers, `26` Diploma Engineers, `24` Skilled Technicians, `12` Site Engineers). Keep `125+` total. | p. 5 |
| **Team (`/about/team`, `Team.tsx`)** | Subtitle: `Ethical leadership, academic rigor, and dedicated branch stewardship across India.` | `[REMOVE]` *(repeats heading)* | none |
| **Team (`/about/team`, `Team.tsx`)** | Callout: `All field investigators and laboratory testing supervisors hold certified training, strict compliance with ISO/IEC 17025...` | `Our Gandhidham, Ahmedabad and Lucknow laboratories are accredited under ISO/IEC 17025:2017.` | p. 8 |
| **Team (`/about/team`, `Team.tsx`)** | Specialists grid (18 members) | Keep exact names, sections and tenures from PDF p. 7 (e.g. Mrs. Komal Rajwani `9 Years with SIMCON`, Mrs. Deepa Jethva `13 Years with SIMCON`, etc.). | p. 7 |
| **Accreditations (`/accreditations`, `certificates.ts`)** | `scope` & `scopeDescription` & `featuredParameters` for TC-5077, TC-9050, TC-13273 | Replace invented lab-specific scopes with exact certificate text: `Field: Testing. Standard: ISO/IEC 17025:2017. Legal Entity: SIMCON TECHNOLOGY PRIVATE LIMITED.` Keep exact Issue Date, Valid Until, Address and Signatories from PDF p. 8. *(Client to supply annexure scope summaries if desired.)* | p. 8 |
| **Accreditations (`NablParametersRadial.tsx`)** | `581+` bottom stat & `Comprehensive Code Standards` (`IS, ASTM, BS, IRC, DIN & AASHTO`) | Use `581` (not `581+`). Keep exact PDF category figures: Soil Lab `79`, Rock Lab `22`, Field `29`, Geophysical `7`, NDT `15`, Material `335`, Steel/Metals/Weld `70`, Water `25`. Remove unverified `DIN & AASHTO` unless client supplies annexures. | pp. 3, 11, 18, 21, 25 |
| **Approvals (`/approvals`, `certificates.ts`)** | Currently 6 cards including **AUDA** (not in PDF) and **Deendayal Port Authority** (client logo on p. 34, not on p. 31), with invented `scopeSummary` text | Replace with **only the 21 organisations shown on PDF page 31** (listed below in Part 3). Remove AUDA, Deendayal Port Authority (from approvals) and CPWD. Show organisation name, reference number (where legible) and date (where legible) only. Remove invented `scopeSummary` sentences. | p. 31 |
| **Services Hub (`/services`, `Services.tsx`)** | `<h1>`: `Specialized Geotechnical, Geophysical & NDT Services` | `Geotechnical, Geophysical, NDT and Material Testing Services` | pp. 10–30 |
| **Services Hub (`/services`, `Services.tsx`)** | Subtitle: `From rotary rock diamond coring... —SIMCON delivers verified empirical parameters across 4 specialized civil engineering pillars.` | `SIMCON carries out soil, rock, field, geophysical, NDT and construction material testing from Gandhidham, Ahmedabad, Lucknow and Indore.` | pp. 10–30, 35 |
| **Services Hub (`/services`, `Services.tsx`)** | Metric tile: `580+ Test Parameters` / badge `580+ Accredited Parameters` | `581 NABL Parameters` | p. 3 |
| **Services Hub (`/services`, `Services.tsx`)** | Material Testing `equipmentLabel` & `keyHardware`: `2000 kN Servo-Hydraulic UTM` | `Servo-Hydraulic Universal Testing Machine (UTM)` *(capacity removed)* | p. 29 |
| **Services Hub (`/services`, `Services.tsx`)** | Geotech `keyHardware` / Geophys `Geode 24-Channel...` / `Multi-Electrode Terrameter` / NDT `CHUM Ultrasonic` / `Profometer` | Remove brand/channel counts not in PDF (`Geode`, `24-Channel`, `Terrameter`). Keep plain names: `Rotary drilling rig`, `Seismograph`, `Resistivity meter`, `GPR`, `UPV`, `Rebound Hammer`, `Cover Meter`, `UTM`, `CTM`. | pp. 14, 19, 20, 22, 25, 29 |
| **Services Hub (`/services`, `Services.tsx`)** | NABL banner copy: `Reports feature digital QR-coded verification to guarantee anti-tamper authenticity across client audits.` | `Scan the QR codes on our certificates page to check the official NABL scope for Gandhidham (TC-5077), Ahmedabad (TC-9050) and Lucknow (TC-13273).` | p. 8 |
| **Services Hub (`/services`, `Services.tsx`)** | Section 3/4/6 eyebrows & redundant subtitles | `[REMOVE LABELS]`; keep heading + table directly. | none |
| **Geotechnical (`/services/geotechnical-services`)** | `services.ts` `fullDescription`: `SIMCON Technology delivers comprehensive geotechnical engineering investigations... verifiable foundation parameters...` | `Soil laboratory testing, rock laboratory testing and field testing from our Gandhidham, Ahmedabad, Lucknow and Indore offices.` | pp. 11–16, 35 |
| **Geotechnical (`/services/geotechnical-services`)** | Hero badge: `1000+ Boreholes & Field Tests` | `2,00,000+ Running meters` | p. 4 |
| **Geotechnical (`/services/geotechnical-services`)** | `GeotechTestingCarousel.tsx` (`pile-load`): `Compressive, uplift pullout, and lateral thrust validation up to 2500+ tonnes with load frames.` | `Static vertical, pull-out and lateral pile load tests.` *(removed `2500+ tonnes`)* | p. 15 |
| **Geotechnical (`/services/geotechnical-services`)** | `Sofware Expertise` (if copied from PDF p. 11) | Fix typo to `Software Expertise`. Keep all 14 soil tests, 13 rock tests and 13 field tests verbatim. | pp. 11–15; DOCX |
| **Geophysical (`/services/geophysical-survey`)** | Subtitle: `Non-invasive subsurface imaging... without excavation.` | `Ten survey methods to map soil, rock, groundwater and buried utilities before excavation.` | pp. 18–20 |
| **Geophysical (`/services/geophysical-survey`)** | Methodology step 2: `24/48-channel high-frequency geophone arrays` | `Geophone arrays and multi-electrode resistivity cables.` *(channel counts removed)* | pp. 19, 20 |
| **Geophysical (`/services/geophysical-survey`)** | Software list (`GeoGiga Seismic Pro`, `Object Mapper`, `IGIS`, `Thermtest`, `Lakkolit`) | Add `ArcGIS / QGIS`, `PIT-W (PDI)` and `CHA-W (PDI) & S-UCMS (Geo)` where appropriate so software matches PDF p. 20. | p. 20 |
| **Geophysical (`/services/geophysical-survey`)** | Carousel `masw-2d` / `vs30-profile`: `24/48-Channel Spreads`, `NEHRP`, `Accelerated Weight Drop` | Keep test names; remove unprinted equipment/code claims (`NEHRP`, `24/48-Channel`). | pp. 19, 20 |
| **NDT (`/services/ndt-structural-integrity`)** | PDF p. 21 tagline (if used): `STRUCTURES INTIGRITY LEADS TO A STRONGER TOMORROW` | Fix typo `Intigrity` -> `Integrity` (or omit slogan). | p. 21 |
| **NDT (`/services/ndt-structural-integrity`)** | `services.ts` `fullDescription`: `...rigorous field testing on highway bridges, metro stations, industrial plants, and government structures...` | `Non-destructive testing, pile integrity testing, bridge load testing and structural health assessment for buildings, bridges, railways, bus terminals, fire stations and power plants.` | pp. 21–24 |
| **NDT (`/services/ndt-structural-integrity`)** | Software list: `Proceq Live` | Remove `Proceq Live` (not in PDF; PDF p. 23 only shows a Proceq ultrasonic display photo). Use `PIT-W (PDI)` and `CHA-W (PDI) & S-UCMS (Geo)` from PDF p. 20. | pp. 20, 23 |
| **NDT (`/services/ndt-structural-integrity`)** | `NdtTestingCarousel.tsx` (`bridge-load-test`): `24-hour elastic recovery`, `IRC:SP:40`, `RILEM TC-43`, `ISO 18649` | Remove unverified duration/standard claims or mark `[CLIENT TO CONFIRM]`. | p. 22 |
| **Material Testing (`/services/material-testing-services`)** | `<h1>` / SEO / Hero: `581+ Parameters` / `581+ Standardized Tests` | `581 NABL Parameters` (PDF p. 25 prints `335` Construction Material, `70` Steel/Metals/Weld, `25` Water Testing). | pp. 3, 25 |
| **Material Testing (`/services/material-testing-services`)** | Hero / desc: `State-of-the-art central testing laboratory...` | `Laboratory testing of cement, aggregates, bitumen, masonry, concrete, steel, welds and water in Gandhidham, Ahmedabad and Lucknow.` | pp. 25–30, 35 |
| **Material Testing (`/services/material-testing-services`)** | `MaterialTestingServices.tsx` line 104 & 621, `MaterialTestingCarousel.tsx` line 21: `1000 kN` UTM | Remove `1000 kN`. Write `Servo-hydraulic Universal Testing Machine (UTM)`. | p. 29 |
| **Material Testing (`/services/material-testing-services`)** | Concrete test 04: `Water Permeability under Pressure (DIN 1048)` / `under 5 bar water pressure` | `Water Permeability / Depth of Water Penetration under Pressure Test` *(removed `5 bar` and unverified `DIN 1048`)* | p. 28 |
| **Material Testing (`/services/material-testing-services`)** | Software tools: `Servo-Hydraulic UTM Console`, `Digital Compression Console`, `Spectrophotometric Assay System` | `[REMOVE]` *(not in PDF; PDF only shows equipment photos, not software names)* | pp. 25, 29, 30 |
| **Material Testing (`ChemicalTestingShowcase.tsx`)** | 6 matrices + 17 parameters | Keep exact 6 matrices and 17 parameters from PDF p. 30. Shorten intro: `Chemical testing across six material groups at our NABL-accredited laboratory.` | p. 30 |
| **Expertise (`/expertise`, `Expertise.tsx`)** | `<h1>`: `Technical Expertise & Numerical Modeling.` | `Geotechnical Engineering and Software` | p. 17 |
| **Expertise (`/expertise`, `Expertise.tsx`)** | 6 domains + expanded bullet lists (`Hardening Soil models (HS / HS Small)`, `barrettes`, `bio-engineering`, `lime, cement, and chemical grouting`) | Keep the 5 exact PDF p. 17 expertise areas and exact scope lines, plus all 7 PDF p. 17 software tools (`PLAXIS 2D`, `LPILE`, `StoneC`, `LIQSVS`, `OpenGround`, `gINT`, `AutoCAD`). Remove extra unprinted bullet items. | p. 17 |
| **Projects (`/projects`, `Projects.tsx`)** | Eyebrow: `NATIONAL INFRASTRUCTURE REPOSITORY • 18+ STATES & UTS` | `[REMOVE LABEL]` | none |
| **Projects (`/projects`, `Projects.tsx`)** | `<h1>`: `Infrastructure Case Studies & Testing Portfolio` | `Our Projects` | p. 2, DOCX |
| **Projects (`/projects`, `Projects.tsx`)** | Hero metrics: `18+ States & UTs`, `1,000+ Field Boreholes` | `6,480+ Projects Completed`, `2,00,000+ Running meters`, `18+ Years`, `4 Offices` | pp. 4, 35 |
| **Projects (`/projects`, `Projects.tsx`)** | Subtitle: `From India's pioneer high-speed bullet train corridor...` | `Selected projects across structural health assessment, metro and bullet train, railway and aviation sectors.` *(PDF pp. 23, 24, 32, 33; more project details to be supplied by client per DOCX.)* | pp. 23, 24, 32, 33; DOCX |
| **Projects (`/projects/:slug`, `projects.ts` & `ProjectDetail.tsx`)** | 15 detailed project records (incl. `AUDA Elevated Corridor`, `Shinkansen`, `8.65 km`, `4 km`, `100% PIT`, `2021-2025`, etc.) + auto-generated `getProjectChallenge()`, `getProjectOutcome()`, `getSiteTerrain()`, `getTechnicalStandards()` | `[CLIENT TO SUPPLY]` Keep only verified PDF project names: **Adani Thermal Plant, Korba** (p. 24: Condition Assessment, Structural Integrity Review, Non Destructive Tests), **Government Premises** (p. 23: CISF, Railways, Bus Terminals & Fire Stations), **Metro & Bullet Train Projects** (p. 32), **Railway & Aviation Projects** (p. 33). Remove **AUDA Elevated Corridor**, remove all auto-generated Challenge / Outcome / Terrain / Deliverable blocks, and hold unverified project pages until client supplies confirmed facts. | pp. 23, 24, 32, 33; DOCX |
| **Clients (`/clients`, `clients.ts`)** | `<h1>`: `Partnerships Built on Engineering Trust.` | `Our Clients` | p. 34 |
| **Clients (`/clients`, `clients.ts`)** | 79 logos (contains `GAIL`, omits 5 logos from PDF p. 34) | Replace `GAIL` with **GPHC** (Row 4 Col 2) and add the 5 missing PDF p. 34 logos: **Kandla Port Trust**, **H.G. Infra Engg. Ltd.**, **SVNIT Surat**, **Deendayal Port Authority**, **Ocean Infra Tech** (total 84 logos). | p. 34 |
| **Our Reach (`/reach`, `Reach.tsx`)** | `<h1>`: `National Reach. Four Strategic Hubs.` | `Our Reach` | p. 35 |
| **Our Reach (`/reach`, `Reach.tsx`)** | Subtitle: `With our corporate headquarters in Gandhidham...` | `Head office in Gandhidham (est. 2008), with branches in Lucknow (2017), Ahmedabad (2019) and Indore (2021).` | pp. 35, 36 |
| **Careers (`/careers`, `Careers.tsx` & `careers.ts`)** | 4 culture highlights (`Over 50% of our core engineering leads have built their careers at SIMCON for 5 to 13+ years.`) + 4 specific job openings + `hr@simcon.co.in` error fallback | `[CLIENT TO SUPPLY]` Remove unverified `50%` stat and unconfirmed job openings/experience ranges. Replace `hr@simcon.co.in` with `info@simcon.co.in`. Keep general application form if SIMCON wants open applications. | pp. 7, 36 |
| **Insights (`/insights`, `/insights/:slug`, `insights.ts`)** | 3 full articles (`seismic-site-classification-masw`, `pile-load-testing-kentledge-vs-dynamic`, `nabl-iso-17025-testing-integrity`) with dates, read times, `1,500 tonnes`, `5-10%`, `Eurocode 8`, `NPL` | `[REMOVE OR CLIENT TO SUPPLY]` None of these articles appear in the PDF. Either hide the section until SIMCON's engineers submit real notes, or replace with client-supplied articles. | none |
| **Contact (`/contact`, `Contact.tsx`)** | `<h1>`: `Connect with Our Engineering Teams.` | `Contact Us` | p. 36 |
| **Contact (`/contact`, `Contact.tsx`)** | SLA box: `Rapid Response SLA: Formal technical proposals and test schedules are processed within 24 business hours across our 4 regional hubs.` | `[REMOVE]` | none |
| **Contact (`/contact`, `Contact.tsx`)** | Success message: `A technical director will review your project parameters and respond within one business day.` | `Thank you. Your enquiry has been received.` *(response SLA removed)* | none |
| **Contact (`/contact`, `Contact.tsx`)** | Service dropdown option: `Comprehensive Tender Testing Package` | `Tender Testing Enquiry` *(and remove duplicate legacy service alias entries from the dropdown)* | DOCX |
| **Contact (`/contact`, `Contact.tsx`)** | 4 office cards | Keep exact Gandhidham, Ahmedabad, Lucknow and Indore addresses, phones and emails from PDF p. 36. Do NOT add Jamnagar. | p. 36 |
| **Legal (`/privacy-policy`, `/terms`, `/cookie-policy`, `Legal.tsx`)** | Privacy para 3: `(NHAI, RVNL, MES, CPWD, State Metros)` / Terms: `NABL-accredited` / Retention: `36 months`, `minimum 5 years`, `12 months` / Effective Date: `November 2024` / Version `2.4` / `Zero Cross-Site Ad Tracking Guarantee` | Remove `CPWD` from approvals wording; ask client's legal adviser to confirm retention periods (`36 months`, `5 years`, `12 months`), effective date and version number. Remove `Google Fonts` / `OpenStreetMap` only if those change; both are technically accurate to the current code. | p. 31 (and client legal review) |
| **404 (`NotFound.tsx`)** | `THIS PATH DOESN'T LEAD ANYWHERE.` | `Page not found` / `The page you opened does not exist.` | none |

---

## Part 2: Claims on the Site Not Supported by `Small_Profile_Simcon.pdf`

Every item below appears in the current codebase (or was generated by it) and **cannot be verified from `_handover/PROFILE_CONTENT.md`**. These must either be removed or confirmed in writing by SIMCON before publishing.

### A. Factual Errors & Direct Contradictions
1. **Mr. Vinesh Maheshwari's title:** Called `Managing Director` in `company.ts` (line 110) and `Chairman & Managing Director` in `team.ts` (lines 16, 43). PDF p. 6 lists him under **Chairman's Message** and lists **Dr. Kalpana Maheshwari** as **Managing Director**.
2. **AUDA approval & project:** `AUDA` appears in `certificates.ts` (approval #4), `Footer.tsx`, `About.tsx`, `seo.ts`, and `projects.ts` (`auda-elevated-corridor`, `4 km Iscon corridor`). **AUDA does not appear anywhere in the PDF.**
3. **UTM capacity contradiction:** Site prints **`1000 kN`** in `MaterialTestingServices.tsx` (lines 104, 621) and `MaterialTestingCarousel.tsx` (line 21), and **`2000 kN`** in `Services.tsx` (lines 53, 55) and `ComprehensiveServices.tsx` (line 101). **The PDF never states a UTM capacity.**
4. **NABL parameter totals (`581+` and `580+`):** Site uses `581+` and `580+` across Header, `Services.tsx`, `MaterialTestingServices.tsx`, `NablAccreditations.tsx`, `NablParametersRadial.tsx`. **The PDF prints `581` (not `581+` or `580+`).**
5. **Clients list mismatch (79 vs. 84):** `clients.ts` contains **`gail.png` (GAIL)**, which is **absent** from PDF p. 34 (Row 4 Col 2 shows **GPHC**). `clients.ts` omits 5 PDF p. 34 logos: **Kandla Port Trust**, **H.G. Infra Engg. Ltd.**, **SVNIT Surat**, **Deendayal Port Authority**, and **Ocean Infra Tech**.
6. **Approvals list mismatch:** `certificates.ts` lists **Deendayal Port Authority (Kandla)** as an approval letter (it is only a client logo on PDF p. 34, not on PDF p. 31) and lists **RVNL** as a standalone letter (RVNL appears only inside the reference number of `TUMAS India and ERKAAS India Joint Venture` on PDF p. 31). `Footer.tsx`, `Header.tsx`, `About.tsx`, and `Legal.tsx` list **CPWD** as an approval/defense approval (CPWD is a client logo on PDF p. 34, not an approval letter on PDF p. 31). Meanwhile, 16 organisations with actual letters on PDF p. 31 are missing from `/approvals`.
7. **PDF footer website typo:** PDF pp. 6–7 print `www.simcon.com`; confirmed correct website is **`www.simcon.co.in`**. (Jamnagar contact on PDF p. 36 is excluded per instruction.)

### B. Unsupported Numbers, Capacities & Timelines
8. **`Zero Long-Term Debt`** (`FinancialGrowth.tsx` line 277) — not in PDF.
9. **`up to 2500+ tonnes`** static pile load test capacity (`GeotechTestingCarousel.tsx` line 117) — not in PDF.
10. **`1,000+` Field Boreholes** (`Projects.tsx`, `GeotechnicalServices.tsx`) — not in PDF (PDF p. 4 gives `2,00,000+ Running meters`).
11. **`18+ States & UTs`** (`Projects.tsx`) — not in PDF (PDF p. 35 map has unlabeled overlapping pins).
12. **`24/48-channel` seismograph / geophone arrays** (`Services.tsx`, `GeophysicalServices.tsx`, `GeophysicalTestingCarousel.tsx`) — not in PDF.
13. **`5 bar` water permeability pressure** (`MaterialTestingServices.tsx` line 93) — not in PDF.
14. **`24-hour elastic recovery`** (`NdtServices.tsx`, `NdtTestingCarousel.tsx`) — not in PDF.
15. **`24–48h` specimen logistics**, **`48–72h` rig mobilization**, **`24 business hours` SLA**, **`one business day` response**, **`48 hours` PDA turnaround** (`Header.tsx`, `RibbonSteps.tsx`, `Contact.tsx`, `projects.ts` IFFCO) — not in PDF.
16. **`Mon – Sat: 9:00 – 19:00` operating hours** (`Footer.tsx` and JSON-LD `openingHours`) — not in PDF.
17. **`Over 50% of our core engineering leads have built their careers at SIMCON for 5 to 13+ years`** (`careers.ts` line 26) — not in PDF.
18. **`1,500 tonnes`** piles and **`5-10%`** working piles (`insights.ts` lines 45, 50) — not in PDF.
19. **`8.65 km`** Indore Metro stretch (`projects.ts` line 103) — not in PDF.
20. **`4 km`** Iscon corridor & **`100% PIT`** (`projects.ts` lines 345, 348) — not in PDF.
21. **`36 months`, `minimum 5 years`, `12 months`** data retention periods (`Legal.tsx` lines 229–231), plus `Effective Date: November 2024` and `Version 2.4` — not in PDF (needs legal review).

### C. Unsupported Brand Names, Software, Emails & Social Links
22. **Brand / hardware names:** `Geode` seismograph, `Terrameter` resistivity system (`Services.tsx`), `Accelerated Weight Drop` (`GeophysicalTestingCarousel.tsx`), `Proceq Live` software (`NdtServices.tsx`, `services.ts` — PDF p. 23 only shows a Proceq ultrasonic meter screen), `Servo-Hydraulic UTM Software`, `Digital Compression Console`, `Spectrophotometric Assay System` (`MaterialTestingServices.tsx`, `services.ts`), `barcoded intake` (`MaterialTestingServices.tsx`), `digital QR-coded reports` / `anti-tamper authenticity` (`Services.tsx`, `ProjectDetail.tsx` — PDF p. 8 puts QR codes on the NABL **certificates**, not on individual test reports).
23. **`hr@simcon.co.in`** (`Careers.tsx` line 221) — not in PDF.
24. **Social media URLs** in `SEOHead.tsx` / `seoBuilder.ts` (LinkedIn, Facebook, Instagram) — not in PDF.
25. **Specific standard / code numbers:** `IS 1892`, `IS 2131`, `IS 2720`, `IS 13030`, `IS 2911`, `IS 1888`, `IS 5249`, `IS 6926`, `IS 9143`, `IS 8764`, `IS 13047`, `IS 10050`, `IS 4144`, `IS 4968`, `IS 15681`, `IS 15736`, `IS 1893`, `IS 13311`, `IS 14893`, `IS 269`, `IS 12269`, `IS 383`, `IS 516`, `IS 1786`, `IS 14268`, `IS 16172`, `IS 456`, `IS 4031`, `IS 4032`, `IS 3812`, `IS 16714`, `IS 2386`, `IS 73`, `IS 1203`, `IS 1205`, `IS 1206`, `IS 1208`, `IS 6241`, `IS 3495`, `IS 2185`, `IS 15658`, `IS 1199`, `IS 3025`, `IS 228`, `IS 4759`, `IS 6745`, `ASTM D422`, `D698`, `D1143`, `D1194`, `D1586`, `D2166`, `D2434`, `D2435`, `D2850`, `D3441`, `D4428`, `D4644`, `D4719`, `D4945`, `D5334`, `D5731`, `D5777`, `D5882`, `D6432`, `D6760`, `D6927`, `D7012`, `D7400`, `C39`, `C114`, `C131`, `C204`, `C597`, `C805`, `C876`, `C1202`, `A370`, `G57`, `IRC:SP:51`, `IRC:SP:40`, `IRC:SP:37`, `IRC:37`, `IEEE 442`, `DIN 1048`, `BS 812`, `AASHTO T245`, `AASHTO T277`, `ISO 6892-1`, `ISO 15630-1`, `ISO 18649`, `ACI 214`, `RILEM TC-43`, `FAA AC 150`, `IBC 2021`, `NEHRP`, `Eurocode 8`, `NPL` traceability. **None of these appear in `Small_Profile_Simcon.pdf`** (only `ISO/IEC 17025:2017` and `ISO 9001 - 2015` appear). Engineers must verify each code against the NABL annexures.

### D. Invented Project Records, Biographies, Jobs, Articles & Certificate Scopes
26. **Project details (`src/data/projects.ts` & `ProjectDetail.tsx`):** `Website_Prototype.docx` notes project details will be supplied later. Beyond **Adani Thermal Plant, Korba** (PDF p. 24) and generic **Government Premises** (PDF p. 23) / **Metro & Bullet Train** (p. 32) / **Railway & Aviation** (p. 33) headings, the following are **not in the PDF**:
    - Project years (`2021-2024`, `2022-2023`, `2023-2024`, `2023-2025`, `2024`, `2024-2025`, `2025`)
    - Project codes (`PRJ-MAHSR-01` through `PRJ-IFFCO-15`)
    - `MAHSR Sabarmati Hub & C6 Package`, `Japanese Shinkansen Criteria`
    - `Bhopal Metro` / `Indore Metro` (`IN04`, `IN05R`, `8.65 km`, `HCC`) — only consultant review letters exist on p. 31
    - `Rishikesh-Karnaprayag Himalayan Railway Tunnel` (`Dilip Buildcon`, `Ev2`)
    - `SECR Tunnels T14, T15 & T16`
    - `Railway Major Bridge No. 60 (Pitol - Jhabua)`
    - `SVPI Airport` (`ATC & NTB`)
    - `Lucknow Airport Inflight Kitchen`
    - `Deendayal Port Oil Jetty No. 07 & Green Hydrogen Area`
    - `DP World Logistics Township & CFS` (`DP World` is not even in the PDF client wall)
    - `NTPC 200MW Khavda Hybrid Power Project (Phase II)` (`DRA`)
    - `AUDA Elevated Corridor`
    - `Mundra Petrochemical Complex & Township` (`Keller`)
    - `IFFCO Kandla Pile Dynamic Load Testing` (plus its custom `challenge`, `solution`, `outcome`)
    - `CAPWAP Numerical Analysis` mentions
    - `Hingoli Solar Park` pin in `IndiaMap.tsx`
    - Auto-generated `getProjectChallenge()`, `getProjectOutcome()`, `getSiteTerrain()`, `getTechnicalStandards()`, and `Deliverable 01/02/03` boxes in `ProjectDetail.tsx`
27. **Leadership biographies & advisor degrees (`team.ts`):** All 10 `bioSnippet` strings, `18+ Years` for Dr. Kalpana Maheshwari, `Ph.D. (Geotechnical Engineering)` for Dr. Shailesh Gandhi and Dr. Kannan Iyer, `Senior Civil & Material Specialist` for Mr. Bharat Dhumania, and role descriptions inside `ORG_STRUCTURE.breakdown` (`M.Tech / M.E.`, `B.Tech / B.E.`, `NABL-trained`).
28. **Job openings (`careers.ts`):** All 4 openings, locations, experience ranges, qualifications and responsibility bullets are not in the PDF.
29. **Technical articles (`insights.ts`):** All 3 articles, authors/dates (`January 2025`, `November 2024`, `August 2024`), read times, body paragraphs and key takeaways are not in the PDF.
30. **Certificate scope descriptions (`certificates.ts`):** All 3 lab-specific `scope`, `scopeDescription` and `featuredParameters` lists are not printed on the scanned PDF p. 8 certificates (the certificates only state `in the field of TESTING` and point to the annexure / QR code).
31. **Approval scope descriptions (`certificates.ts`):** All 6 `scopeSummary` sentences are not in the PDF.
32. **Expertise extra bullets (`Expertise.tsx`):** `Hardening Soil models (HS / HS Small)`, `socketed barrettes`, `multi-strutted excavation`, `basal heave`, `lime, cement, and chemical grouting`, `MSE bridge approaches`, `slope bio-engineering` are not on PDF p. 17.
33. **Unused file `src/components/services/ServiceParameterInspector.tsx` and `src/data/parameters.ts`:** Also contain unverified test descriptions, apparatus claims and standard codes (`isro`, `scpt`, `k-value`, etc.) — currently unused in the app; recommend removing or leaving out of scope.

---

## Part 3: Verified Approvals & Empanelments List (PDF Page 31 Only)

Replace the current 6-card list on `/approvals` with **only these 21 organisations** from PDF page 31 (no invented scope descriptions; keep `[unclear]` items flagged for client confirmation of exact ref/date):

1. National Highways Authority of India (NHAI) - ref `NHAI/HO/Empanelment/AE_IE_DPR/2024/238843/161768` (partial), date `27.04.2026`
2. Airports Authority of India (AAI) - ref partially unclear, date obscured
3. Gujarat Maritime Board (GMB) - ref partial (`.../GEN/29/1732`), date partial (`16/.../2026`)
4. SYSTRA - ref `PMCS/EDFC2/LTT/2024/0368` (partial), date obscured
5. HQ Chief Engineer (AF), Military Engineer Services (MES), Gandhinagar - ref `30302/ 60 /E3`, date `26 Nov 2024`
6. Engineers India Limited (EIL) - ref and date obscured
7. National High Speed Rail Corporation Ltd. (NHSRCL) - ref unclear, date `15.01.2021`
8. Hindustan Petroleum Corporation Limited (HPCL) - ref partial (`.../ADI/DRA/Material/99`), date `19-07-2024`
9. Rail Land Development Authority (RLDA), Ahmedabad - ref obscured, date `25-01-20[unclear]`
10. North Central Railway, Electrical (TRD), DRM Office Prayagraj - ref partial, date `03.06.202[unclear]`
11. WAPCOS Limited - ref partial (`WAP/AI/Geotech/Empanelment/2026/L...`), date `27.01.2026`
12. Intercontinental Consultants and Technocrats Pvt. Ltd. (ICT) - ref `ICT/NH-28/TL/2024-25/File-14/669` (unclear), date `29.01.2025`
13. Power Grid Corporation of India (POWERGRID) - ref partial, date `09/09/20[unclear]`
14. DB-PINI-Louis Berger SAS (Bhopal & Indore Metro General Consultant) - no ref/date shown
15. AECOM / AEON Consortium (Chennai Metro Rail Project Phase-II) - ref `AEON-ITDC-FO-C4-UG01-QMS-08-24-2341`, date `05 Aug 2024`
16. Japan High Speed Rail Electric Engineering Co., Ltd. (Mumbai-Ahmedabad High Speed Railway Project) - ref `JE-SLT-2406-4218`, no date shown
17. Gujarat Industrial Development Corporation (GIDC), Gandhinagar - ref and date in Gujarati, partially unclear
18. TUMAS India and ERKAAS India Joint Venture - ref `TU-ER/RVNL/PMC/BBB/Bridge/PKG-4/344`, date `18.05.2024`
19. Sardar Sarovar Narmada Nigam Limited (SSNNL) - ref and date in Gujarati, partially unclear
20. DB / GEODATA / Louis Berger (Bhopal Metro Rail Project DRS) - ref `BH-05-BIG-GEO-DRS-00004` (unclear), no date shown
21. South East U.P. Power Transmission Company Limited, Lucknow - ref and date obscured

---

## Items Waiting for Your Approval Before Step 2 (Code Edits)
1. Approve or adjust the proposed copy table above.
2. Confirm whether to **remove** or **keep as placeholder** the 3 `/insights` articles, 4 `/careers` job openings, and the 14 unverified `/projects/:slug` records (keeping only PDF p. 24 `Adani Thermal Plant, Korba` until details are supplied).
3. Supply verified values if you want them shown: UTM capacity (or leave blank), operating hours, HR email (if different from `info@simcon.co.in`), clean PDF p. 31 approval letter refs/dates, NABL annexure scope summaries, and social media URLs.
4. Confirm whether the listed IS / ASTM / IRC / IEEE / BS codes should remain on service pages pending NABL annexure review.
5. Confirm whether `/clients` should be updated to all 84 logos from PDF p. 34 (replacing `GAIL` with `GPHC` and adding the 5 missing logos).
