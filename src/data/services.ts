export interface SubDisciplineItem {
  id: string;
  title: string;
  codeRef?: string;
  description: string;
  matricesCovered?: string[];
  items: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  heroImage: string;
  category: string;
  keyCapabilities: string[];
  subDisciplines?: SubDisciplineItem[];
  softwareTools?: {
    name: string;
    purpose: string;
  }[];
  standardsAndCodes?: string[];
  relatedProjectSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceItem[] = [
  // =========================================================================
  // PILLAR 1: GEOTECHNICAL SERVICES
  // =========================================================================
  {
    id: "geotechnical-services",
    number: "01",
    slug: "geotechnical-services",
    title: "Geotechnical Services",
    shortDescription: "NABL-accredited soil and rock laboratory testing, rotary drilling and field testing across India.",
    fullDescription: "Soil laboratory testing, rock laboratory testing and field testing from our Gandhidham, Ahmedabad, Lucknow and Indore offices. We carry out drilling, sampling, lab testing and foundation load tests for rail, metro, highway, port, energy and industrial projects.",
    iconName: "Layers",
    heroImage: "/assets/projects/nhai-expressway-geotechnical-site-drilling.webp",
    category: "Geotechnical Engineering",
    keyCapabilities: [
      "Rotary core drilling in rock, weathered strata and soil",
      "Standard Penetration Testing (SPT)",
      "Undisturbed soil sampling for shear and consolidation tests",
      "Laboratory soil mechanics and automatic triaxial compression tests",
      "Rock mechanics testing, Brazilian tensile and rock triaxial tests",
      "Field pile load tests (vertical, pullout, lateral and dynamic) and plate load tests"
    ],
    subDisciplines: [
      {
        id: "soil-testing",
        title: "Soil Laboratory Testing",
        description: "Physical, mechanical, index and consolidation tests carried out in our NABL-accredited laboratories.",
        items: [
          "Grain Size Analysis – Sieve & Hydrometer Analysis",
          "Atterberg’s Limit Test",
          "Specific Gravity Test",
          "Relative Density Test",
          "Free Swell Index",
          "Swelling Pressure Test",
          "Compaction Test – Standard & Modified Proctor",
          "Laboratory CBR Test – Soaked & Unsoaked",
          "Permeability Test",
          "Digital Direct Shear Test",
          "Laboratory Vane Shear Test",
          "Unconfined Compressive Strength (UCS) Test",
          "Automatic Triaxial Compression Test – UU, CU & CD",
          "Digital Consolidation Test"
        ]
      },
      {
        id: "rock-testing",
        title: "Rock Laboratory Testing",
        description: "Physical, strength and petrographic tests on rock core specimens for foundations, tunnels and slopes.",
        items: [
          "Petrographic Analysis",
          "Density Test",
          "Specific Gravity Test",
          "Porosity Test",
          "Water Absorption Test",
          "Slake Durability Index Test",
          "Cerchar Abrasivity Index Test",
          "Schmidt Impact Hammer Test",
          "Point Load Strength Index Test",
          "Uniaxial Compressive Strength (UCS) Test",
          "Brazilian Tensile Strength Test",
          "Modulus of Elasticity & Poisson’s Ratio for Rock",
          "Rock Triaxial Compression Test"
        ]
      },
      {
        id: "field-testing",
        title: "Advanced Field Testing",
        description: "In-situ penetration, bearing capacity and pile load tests carried out on site.",
        items: [
          "Static / Dynamic Cone Penetration Test (SCPT/DCPT)",
          "Standard Penetration Test (SPT)",
          "Modulus of Subgrade Reaction Test (K-Value Test)",
          "Field CBR Test",
          "Field Vane Shear Test",
          "ECPTU – Electrical Cone Penetration Test with Pore Pressure Measurement",
          "Field Permeability Test",
          "Pressuremeter Test – In-Situ Modulus of Elasticity",
          "Bi-Directional Load Test",
          "Static/Cyclic Plate Load Test (PLT)",
          "Static/Cyclic Pile Load Test – Vertical, Pullout & Lateral (SPLT)",
          "High Strain Pile Dynamic Test (DPLT)",
          "Block Vibration Test (BVT)"
        ]
      }
    ],
    softwareTools: [
      { name: "PLAXIS 2D", purpose: "Finite-element soil-structure interaction and excavation modelling" },
      { name: "LPILE", purpose: "Lateral load-deflection analysis of pile foundations" },
      { name: "StoneC", purpose: "Stone-column design and ground improvement" },
      { name: "LIQSVS", purpose: "Liquefaction potential assessment" },
      { name: "OpenGround", purpose: "Borehole data management and geological logs" },
      { name: "gINT", purpose: "Subsurface log reporting and data management" },
      { name: "AutoCAD", purpose: "Geotechnical drawings and cross-sections" }
    ],
    standardsAndCodes: ["IS 1892", "IS 2131", "IS 2720", "IS 13030", "IS 2911", "ASTM D422", "ASTM D1586", "ASTM D2166"],
    relatedProjectSlugs: ["metro-bullet-train-projects", "railway-aviation-projects"],
    seoTitle: "Geotechnical Services & Soil Testing in Gandhidham, Ahmedabad, Lucknow & Indore | SIMCON",
    seoDescription: "Soil lab testing (14 tests), rock lab testing (13 tests) and advanced field testing (13 tests) from SIMCON offices in Gandhidham, Ahmedabad, Lucknow and Indore."
  },

  // =========================================================================
  // PILLAR 2: GEOPHYSICAL SURVEY
  // =========================================================================
  {
    id: "geophysical-survey",
    number: "02",
    slug: "geophysical-survey",
    title: "Geophysical Survey",
    shortDescription: "Ten seismic, electrical, radar and thermal survey methods for subsurface investigation.",
    fullDescription: "Ten survey methods to map soil, rock, groundwater and buried utilities before excavation. Geophysical surveys cover long alignments without digging test pits.",
    iconName: "Activity",
    heroImage: "/assets/services/geophysical/masw-seismic-imaging-2d.webp",
    category: "Subsurface Geophysics",
    keyCapabilities: [
      "Multichannel Analysis of Surface Waves (MASW) for shear wave velocity (Vs30) and seismic site classification",
      "Seismic Refraction Test (SRT) for bedrock depth and rippability",
      "Crosshole Seismic Test (CHST) and Downhole Seismic Test (DHT) for dynamic soil and rock parameters",
      "2D and 3D Electrical Resistivity Tomography (ERT) for strata and water table mapping",
      "Ground Penetrating Radar (GPR) for underground utility mapping and void detection",
      "Thermal Resistivity Testing for underground cable and power projects"
    ],
    subDisciplines: [
      {
        id: "geophysical-methods",
        title: "Geophysical Survey Disciplines",
        description: "Ten geophysical survey methods for linear corridors and project sites.",
        items: [
          "Multichannel Analysis of Surface Waves (MASW)",
          "Seismic Refraction Test (SRT)",
          "Crosshole Seismic Test (CHST)",
          "Downhole Seismic Test (DHT)",
          "Electrical Resistivity Tomography – 2D & 3D ERT Survey",
          "Vertical Electrical Sounding (VES)",
          "Ground Penetrating Radar Test (GPR)",
          "Thermal Resistivity Test",
          "Borehole Deviation Test",
          "Geo-Mapping – Open Pit Foundation"
        ]
      }
    ],
    softwareTools: [
      { name: "ArcGIS / QGIS", purpose: "Geospatial mapping and survey layout presentation" },
      { name: "Object Mapper", purpose: "GPR data processing and utility mapping" },
      { name: "IGIS", purpose: "Electrical Resistivity Tomography (ERT) and VES inversion" },
      { name: "PIT-W (PDI)", purpose: "Pile integrity signal processing" },
      { name: "CHA-W (PDI) & S-UCMS (Geo)", purpose: "Cross-hole sonic logging processing" },
      { name: "Lakkolit", purpose: "Seismic travel-time data processing" },
      { name: "GeoGiga Seismic Pro", purpose: "Seismic refraction and surface wave dispersion analysis" },
      { name: "Thermtest", purpose: "Soil thermal resistivity analysis" }
    ],
    standardsAndCodes: ["ASTM D5777", "ASTM D4428", "ASTM D6432", "IS 15681", "IS 1893", "IEEE 442"],
    relatedProjectSlugs: ["metro-bullet-train-projects", "railway-aviation-projects"],
    seoTitle: "Geophysical Survey Services (MASW, SRT, ERT, GPR) | SIMCON Technology",
    seoDescription: "Ten geophysical survey methods including MASW, SRT, CHST, DHT, ERT 2D/3D, VES, GPR and thermal resistivity testing by SIMCON Technology."
  },

  // =========================================================================
  // PILLAR 3: NDT AND STRUCTURAL INTEGRITY ASSESSMENT
  // =========================================================================
  {
    id: "ndt-structural-integrity",
    number: "03",
    slug: "ndt-structural-integrity",
    title: "NDT and Structural Integrity Assessment",
    shortDescription: "Pile integrity testing, sonic logging, concrete NDT, bridge load tests and structural health assessment.",
    fullDescription: "Non-destructive testing, pile integrity testing, bridge load testing and structural health assessment for buildings, bridges, railways, bus terminals, fire stations and power plants.",
    iconName: "Building2",
    heroImage: "/assets/services/ndt/rebound-hammer-concrete-testing.webp",
    category: "Structural Diagnostics & NDT",
    keyCapabilities: [
      "Low Strain Pile Integrity Test (PIT) for pile shaft continuity",
      "Cross-Hole Sonic Logging (CHST/CHUM) for drilled shaft concrete integrity",
      "Rebound Hammer and Ultrasonic Pulse Velocity (UPV) for concrete quality checks",
      "Half-Cell Potential testing for rebar corrosion checks",
      "Cover Meter / Profometer scanning for rebar location and cover depth",
      "Span / Bridge Load Test with deflection monitoring",
      "Structural condition assessment and integrity review"
    ],
    subDisciplines: [
      {
        id: "ndt-testing",
        title: "Non-Destructive Testing (NDT)",
        description: "Field NDT tests for concrete structures and deep piles.",
        items: [
          "Low Strain Pile Integrity Test (PIT)",
          "Half-Cell Potential Test",
          "Rebound Hammer Test",
          "Cover Meter / Profometer Test",
          "Span / Bridge Load Test",
          "Carbonation Depth Test",
          "Ultrasonic Pulse Velocity (UPV)",
          "Cross-Hole Sonic Logging Test (CHST/CHUM)"
        ]
      },
      {
        id: "structural-health",
        title: "Structural Health Assessment",
        description: "Condition assessment, vibration monitoring, distress root-cause evaluation, and rehabilitation advisory.",
        items: [
          "Span Deflection & Proof Load Verification",
          "Vibration & Dynamic Response Monitoring",
          "Distress, Cracking & Carbonation Root-Cause Analysis",
          "Structural Capacity Assessment & Retrofitting Solutions"
        ]
      }
    ],
    softwareTools: [
      { name: "PIT-W (PDI)", purpose: "Low strain pile integrity signal processing" },
      { name: "CHA-W (PDI) & S-UCMS (Geo)", purpose: "Cross-hole sonic logging processing" }
    ],
    standardsAndCodes: ["IS 13311 (Parts 1 & 2)", "IS 14893", "ASTM D5882", "ASTM D6760", "ASTM C876", "IRC:SP:51"],
    relatedProjectSlugs: ["adani-thermal-power-plant", "government-premises-structural-health-assessment"],
    seoTitle: "NDT & Structural Integrity Testing in Gandhidham, Ahmedabad & Lucknow | SIMCON",
    seoDescription: "NDT testing (UPV, Rebound Hammer, Half-Cell, Cover Meter), pile integrity testing (PIT, CHST/CHUM), bridge load tests and structural health assessment."
  },

  // =========================================================================
  // PILLAR 4: MATERIAL TESTING SERVICES
  // =========================================================================
  {
    id: "material-testing-services",
    number: "04",
    slug: "material-testing-services",
    title: "Material Testing Services",
    shortDescription: "Physical, mechanical and chemical testing of cement, aggregates, bitumen, masonry, concrete, steel and water.",
    fullDescription: "Laboratory testing of cement, aggregates, bitumen, masonry, concrete, steel, welds and water in Gandhidham, Ahmedabad and Lucknow. NABL-accredited under ISO/IEC 17025:2017 across 581 parameters (335 construction material, 70 steel/metals/weld and 25 water testing parameters printed in our profile).",
    iconName: "FlaskConical",
    heroImage: "/assets/services/materials/universal-testing-machine-utm-steel.webp",
    category: "Construction Material Testing",
    keyCapabilities: [
      "Physical and mechanical testing of cement, fly ash and GGBS",
      "Aggregate grading, crushing, impact, abrasion, soundness and petrographic testing",
      "Bitumen and emulsion testing including viscosity, penetration, softening point and Marshall stability",
      "Masonry testing on bricks, blocks, pavers and tiles",
      "Fresh and hardened concrete testing including core strength, RCPT and RCMT",
      "Steel rebar tensile, bend/re-bend, coupler tensile and prestressing strand tests",
      "Chemical testing across 6 material groups: cement, aggregates/concrete, admixtures, soil/bentonite, water and steel"
    ],
    subDisciplines: [
      {
        id: "cementitious",
        title: "Cementitious Material Testing",
        description: "Physical and mechanical testing of cement, fly ash and GGBS.",
        items: [
          "Compressive Strength Test",
          "Standard Consistency Test",
          "Initial & Final Setting Time Test",
          "Fineness Test – Blaine Air Permeability / Sieve Method",
          "Cement Soundness Test – Le Chatelier / Autoclave Method",
          "Density / Specific Gravity Test",
          "Drying Shrinkage Test",
          "Lime Reactivity Test",
          "Slag Activity Index Test",
          "Moisture Content Determination"
        ]
      },
      {
        id: "aggregates",
        title: "Aggregate Testing",
        description: "Physical, mechanical, and grading properties of fine and coarse mineral aggregates.",
        items: [
          "Sieve Analysis / Grading Test",
          "Specific Gravity & Water Absorption Test",
          "Bulk Density & Voids Test",
          "Aggregate Crushing Value Test",
          "Aggregate Impact Value Test",
          "Los Angeles / Aggregate Abrasion Value Test",
          "Ten Percent Fines Value Test",
          "Flakiness Index Test",
          "Elongation Index Test",
          "Combined Flakiness & Elongation Index Test",
          "Aggregate Soundness Test – Na₂SO₄ / MgSO₄",
          "Deleterious Materials Determination – Clay Lumps, Soft Particles, Coal & Lignite",
          "Fines / Silt Content Determination",
          "Sand Equivalent Test",
          "Petrographic Examination"
        ]
      },
      {
        id: "bituminous",
        title: "Bituminous Material Testing",
        description: "Pavement binder rheology, viscosity, penetration, and asphalt mix stability tests.",
        items: [
          "Penetration",
          "Ductility",
          "Softening Point",
          "Absolute Viscosity",
          "Kinematic Viscosity",
          "Saybolt Furol Viscosity",
          "Flash Point",
          "Specific Gravity",
          "Loss on Heating",
          "Solubility",
          "Stripping Value",
          "Marshall Stability & Flow",
          "Binder Content",
          "Paraffin Wax Content",
          "Particle Charge",
          "Residue by Evaporation",
          "Residue on 600 µm Sieve",
          "Miscibility with Water",
          "Low-Temperature Coagulation"
        ]
      },
      {
        id: "masonry",
        title: "Masonry Material Testing (Brick, Block, Paver & Tile Tests)",
        description: "Structural bricks, concrete blocks, interlocking pavers, kerb stones, and ceramic tiles.",
        items: [
          "Compressive Strength Test",
          "Water Absorption Test",
          "Density / Dry Density Determination",
          "Dimensional Measurement & Tolerance",
          "Drying Shrinkage Test",
          "Moisture Movement Test",
          "Efflorescence Test",
          "Abrasion Resistance Test",
          "Splitting Tensile Strength Test",
          "Flexural Strength / Breaking Load Test",
          "Modulus of Rupture Test",
          "Surface Quality Assessment",
          "Chemical Resistance Test – Tiles",
          "Masonry Mortar Compressive Strength Test"
        ]
      },
      {
        id: "concrete",
        title: "Concrete Testing",
        description: "Fresh concrete rheology, hardened strength, durability parameters, and permeability testing.",
        items: [
          "Concrete Slump Test",
          "Air Content Test",
          "Bleeding Test",
          "Initial & Final Setting Time Test",
          "Compressive Strength Test – Cube / Cylinder",
          "Concrete Core Compressive Strength Test",
          "Accelerated Curing Compressive Strength Test",
          "Flexural Strength Test",
          "Splitting Tensile Strength Test",
          "Density Determination",
          "Water Permeability / Depth of Water Penetration under Pressure Test",
          "Drying Shrinkage / Length Change Test",
          "Modulus of Elasticity & Poisson’s Ratio Test",
          "Rapid Chloride Penetration Test (RCPT)",
          "Rapid Chloride Migration Test (RCMT)"
        ]
      },
      {
        id: "steel-metals",
        title: "Steel, Metals & Weld Mechanical Testing",
        description: "Mechanical testing of TMT rebars, structural steel sections, mechanical couplers, and welds.",
        items: [
          "Tensile Test – Tensile Strength, Yield Strength, 0.2% Proof Stress & Elongation",
          "Bend Test / Re-Bend Test",
          "Coupler Static Tensile Test",
          "Mass per Metre Determination",
          "Prestressing Strand Breaking Strength Test",
          "Prestressing Strand Dimensional & Mass Verification",
          "Face Bend Test",
          "Root Bend Test",
          "Nick Break / Fracture Test",
          "Transverse Bend Test",
          "Transverse Tensile Test",
          "Charpy Impact Test",
          "Rockwell Hardness Test",
          "Macroscopic Examination"
        ]
      },
      {
        id: "chemical-testing",
        title: "Chemical Testing",
        description: "Chemical testing across six material groups at our NABL-accredited laboratory.",
        matricesCovered: [
          "Cement & Cementitious Materials",
          "Aggregates & Concrete",
          "Admixtures",
          "Soil, Bentonite & Polymer",
          "Construction Water & Drinking Water",
          "Steel, Metals & Alloys"
        ],
        items: [
          "pH",
          "Chloride",
          "Sulphate / SO₃",
          "Alkali Content",
          "Loss on Ignition",
          "Insoluble Residue",
          "Free Lime",
          "Moisture Content",
          "Major Oxides (SiO₂, Al₂O₃, CaO, MgO, Fe₂O₃)",
          "Organic Matter",
          "Alkali–Aggregate Reactivity",
          "Acidity / Alkalinity",
          "TDS / TSS",
          "Total Hardness",
          "Fixed & Volatile Residue",
          "Steel / Alloy Composition",
          "Zinc Coating Mass"
        ]
      }
    ],
    standardsAndCodes: ["IS 269", "IS 383", "IS 516", "IS 1786", "IS 14268", "IS 456", "ASTM C39", "ASTM C1202", "ASTM A370"],
    relatedProjectSlugs: ["adani-thermal-power-plant", "metro-bullet-train-projects"],
    seoTitle: "Material Testing Lab in Gandhidham, Ahmedabad & Lucknow | SIMCON Technology",
    seoDescription: "NABL-accredited material testing for cement, aggregates, bitumen, masonry, concrete, steel, welds and water in Gandhidham, Ahmedabad and Lucknow."
  },

  // =========================================================================
  // LEGACY ALIASES (Ensures any previous bookmarks/links resolve smoothly)
  // =========================================================================
  {
    id: "geotechnical-investigation",
    number: "01",
    slug: "geotechnical-investigation",
    title: "Geotechnical Investigation",
    shortDescription: "Subsurface exploration, rotary rock coring and testing (part of Geotechnical Services).",
    fullDescription: "Please refer to Geotechnical Services for soil, rock and advanced field testing.",
    iconName: "Layers",
    heroImage: "/assets/projects/nhai-expressway-geotechnical-site-drilling.webp",
    category: "Geotechnical Engineering",
    keyCapabilities: ["Rotary Core Drilling", "SPT", "Undisturbed Sampling", "Permeability Testing"],
    relatedProjectSlugs: ["metro-bullet-train-projects"],
    seoTitle: "Geotechnical Investigation | SIMCON Technology",
    seoDescription: "Soil, rock and field geotechnical testing."
  },
  {
    id: "material-testing",
    number: "04",
    slug: "material-testing",
    title: "Construction Material Testing",
    shortDescription: "Laboratory testing of concrete, aggregates, steel, bitumen, and chemical parameters.",
    fullDescription: "Please refer to Material Testing Services for complete details.",
    iconName: "FlaskConical",
    heroImage: "/assets/services/materials/universal-testing-machine-utm-steel.webp",
    category: "Construction Material Testing",
    keyCapabilities: ["Cementitious Testing", "Aggregate Testing", "Concrete Testing", "Steel Testing"],
    relatedProjectSlugs: ["adani-thermal-power-plant"],
    seoTitle: "Construction Material Testing | SIMCON Technology",
    seoDescription: "NABL accredited material testing."
  },
  {
    id: "structural-health-assessment",
    number: "03",
    slug: "structural-health-assessment",
    title: "Structural Health Assessment & NDT",
    shortDescription: "Non-destructive testing, bridge load tests and structural health assessment.",
    fullDescription: "Please refer to NDT and Structural Integrity Assessment for complete details.",
    iconName: "Building2",
    heroImage: "/assets/services/ndt/rebound-hammer-concrete-testing.webp",
    category: "NDT & Structural Diagnostics",
    keyCapabilities: ["Pile Integrity Testing", "Cross-Hole Sonic Logging", "Rebound Hammer", "Bridge Load Tests"],
    relatedProjectSlugs: ["adani-thermal-power-plant"],
    seoTitle: "Structural Health Assessment & NDT | SIMCON Technology",
    seoDescription: "Non-destructive testing and structural health assessment."
  }
];
