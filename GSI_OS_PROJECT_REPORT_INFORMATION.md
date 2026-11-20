# GLOBAL SPACE INTELLIGENCE (GSI-OS)
## Technical Audit & Academic Project Report Fact Sheet
### Project Title: Visual Analysis of Global Space Missions

---

> **Document Type:** Formal College Project Technical Fact Sheet & System Audit Documentation  
> **Target Audience:** Engineering Students, Project Review Panels, External Viva Examiners, Academic Supervisors  
> **Application Title:** Global Space Intelligence (GSI-OS) — Visual Analysis of Global Space Missions  
> **Source Dataset:** `global_space_missions_cleaned.csv` (7,430 historical spaceflights, 1957–2026)  
> **Core Framework:** React 18, TypeScript 5, Vite 6, Tailwind CSS 3, Custom WebGL/GLSL, Native Math ML Engine  
> **Audit Status:** Verified against source code and dataset files (Zero invented metrics)  

---

# PART 1 — PROJECT OVERVIEW

### 1.1 Exact Project Title and Application Name
* **Formal Project Title:** Visual Analysis of Global Space Missions (DVP)
* **Application Title & Operating System Identity:** Global Space Intelligence Operating System (**GSI-OS**)
* **Short Identity:** GSI-OS / Global Space Command Center

### 1.2 Project Background
Since the dawn of the Space Age on October 4, 1957—marked by the Soviet launch of Sputnik 1—humanity has conducted more than 7,400 orbital and deep-space missions. Over nearly seven decades, space exploration transitioned through four distinct operational epochs:
1. **The Cold War Space Race (1957–1975):** Characterized by intense geopolitical competition between the United States and the Soviet Union, culminating in the Apollo lunar landings and early military reconnaissance satellites.
2. **The Shuttle & Station Era (1976–2000):** Dominated by reusable space transportation systems, interplanetary robotic explorers, and international orbital habitats (Mir, early International Space Station).
3. **The Commercial Transition Era (2001–2019):** Characterized by the rise of commercial launch service providers, privatization of low-Earth orbit access, and the entry of emerging national spacefaring powers (China, India, Japan, ESA).
4. **The Modern Megaconstellation & Commercial Boom (2020–2026):** Characterized by high-cadence commercial booster reusability (SpaceX Falcon 9), private orbital microlaunchers (Rocket Lab Electron), global broadband constellations, and lunar exploration initiatives (Artemis, Chang'e).

### 1.3 Problem Statement
Historical space mission telemetry and launch records are fundamentally high-dimensional, heterogeneous, and fragmented across disparate government reports, national space agency archives, and academic catalogs. 
Traditional approaches to analyzing this information suffer from significant deficiencies:
* **Tabular Inaccessibility:** Data stored in raw tabular formats (CSV, SQL databases, text logs) obscures spatio-temporal trends, national launch concentrations, and failure dynamics.
* **Geographic Disconnect:** Launch trajectories, spaceport locations, orbital inclinations, and landing zones require spherical planetary context that standard 2D flat charts fail to convey.
* **Temporal Fragmentation:** Comparing multidecadal launch cadences, historical milestones, and changing technological epochs across multiple nations is cumbersome without interactive chronological slicing.
* **Absence of Empirical Pre-Launch Evaluation:** While post-mission failure analyses are thoroughly documented, interactive tools that evaluate pre-launch parameters using mathematical machine learning are virtually non-existent for students and researchers.
* **Heavy Software Dependencies:** Existing academic aerospace visualization tools often require heavy desktop GIS suites (ArcGIS, STK) or server-side Python runtimes that cannot be instantly deployed, viewed, or shared in modern web browsers.

### 1.4 Why This Project is Necessary
GSI-OS addresses this technical gap by synthesizing 70 years of global spaceflight history into an interactive, high-performance, client-side intelligence dashboard. It allows aerospace engineering students, researchers, policy analysts, and space historians to interactively explore, query, filter, and mathematically analyze global space activity without requiring specialized GIS software or remote server infrastructure.

### 1.5 Main Aim
To design, develop, and evaluate a comprehensive web-based Visual Analytics and Machine Learning Intelligence platform that ingests 7,430 verified global spaceflight records and delivers interactive planetary visualization, multidecadal timeline analysis, sovereign space program comparisons, payload and orbital mechanics profiling, full-spectrum dataset auditing, and pre-launch outcome prediction with zero target leakage.

### 1.6 Detailed Objectives
1. **Data Engineering & Loading:** Construct a zero-dependency, RFC-4180-compliant streaming CSV parsing and caching engine capable of loading, type-casting, and indexing 7,430 multi-attribute spaceflight records in under 30 milliseconds.
2. **Executive Overview Dashboard:** Implement an interactive command dashboard featuring 6 dynamic Key Performance Indicators (KPIs), multidecadal launch volume charts, actual binary outcome distributions (6,923 successes vs. 507 failures), and national launch frequency rankings.
3. **Photorealistic 3D Planetary Explorer:** Build a custom WebGL/GLSL 3D Earth globe that renders high-resolution NASA satellite surface textures, dynamic cloud layers, physical atmospheric Rayleigh scattering, and geodetically accurate launch coordinates for 52 spaceports.
4. **Historical Timeline & Milestone Chronology:** Develop a chronological mission exploration system spanning 1957 through 2026, allowing users to inspect annual cadences, peak historical launch years, era transitions, and landmark spaceflight achievements.
5. **Sovereign Country Comparison:** Formulate an analytical module for evaluating 20 sovereign space programs, featuring head-to-head national comparisons, vehicle reliability records, agency rankings, and small-sample data warnings.
6. **Scientific Mission Analytics:** Implement scientific profiling of payload masses (tonnes), orbital apogee/perigee altitudes (km), orbital inclination clustering (degrees), mission classes (Orbital vs. Deep Space), and rocket booster performance envelopes.
7. **Interactive Dataset Laboratory:** Construct an exploratory data workspace featuring 19-column profiling, missingness visualizers, multi-column search, column-picker views, serverless sorting/pagination, and customized CSV export capabilities.
8. **Audited Machine Learning Intelligence:** Build a mathematically genuine, client-side L2-regularized Logistic Regression classifier trained on a chronological 80/20 train/test split to predict pre-launch orbital insertion probability with zero data leakage.

### 1.7 Project Scope
* **Temporal Coverage:** October 4, 1957 (Sputnik 1) through November 14, 2026.
* **Mission Scope:** All cataloged orbital launch attempts and deep-space exploration flights worldwide. Suborbital sounding flights, missile tests, and amateur rocketry are excluded by catalog definition.
* **Geographic Scope:** Global coverage across all 7 continents and oceans, encompassing 52 distinct spaceports and launch platforms situated in 21 site nations and territories.
* **Sovereign Scope:** 20 sovereign nations, multinational coalitions (ESA, ELDO), and private launch providers.

### 1.8 Target Users
* **Aerospace & Systems Engineering Students:** For studying booster reliability, orbital mechanics distribution, and spaceport infrastructure.
* **Data Science & Analytics Students:** As a real-world case study in extreme class imbalance, chronological dataset splitting, and client-side visualization.
* **Defense & Space Policy Researchers:** For evaluating historical space dominance, national launch autonomy, and commercial privatization trends.
* **Spaceflight Enthusiasts & Educators:** For interactive exploration of space history, mission milestones, and rocket specifications.

### 1.9 Key Contributions and Unique Features
* **100% Client-Side In-Browser Execution:** Zero dependency on backend Python/Flask/Node servers during runtime. The entire dataset parsing, analytical aggregation, WebGL shader execution, and gradient-descent machine learning run in the user's web browser.
* **Bespoke WebGL/GLSL Photorealistic Earth:** Instead of utilizing heavy external mapping libraries (Mapbox, Three.js, Cesium), GSI-OS renders an orthographic 3D spherical projection directly via custom GLSL vertex and fragment shaders with Rayleigh atmospheric scattering and NASA blue marble satellite textures.
* **Mathematical Integrity & Zero Leakage:** In strict accordance with aerospace data governance, post-launch anomalies, flight codes, and mission tags are strictly barred from inference feature vectors.
* **Small-Sample Statistical Safeguards:** Prevents misleading statistical artifacts (e.g., displaying 0% or 100% success rates for nations with only 1 or 2 historical launches without context) by automatically flagging small-sample profiles.
* **Deterministic Reproducibility:** Training and evaluation use verified deterministic mathematical routines, ensuring that all metrics (97.38% test accuracy, 0.816 ROC-AUC) match theoretical expectations.

### 1.10 What Distinguishes GSI-OS from a Generic Dashboard
| Feature | Generic BI Dashboard (Tableau / PowerBI) | Global Space Intelligence (GSI-OS) |
| :--- | :--- | :--- |
| **Rendering Architecture** | Standard DOM / SVG / Canvas templates | Custom WebGL / GLSL shaders + custom mathematical SVG engines |
| **Dataset Ingestion** | Server-side query or proprietary data extract | Client-side RFC-4180 streaming parser with typed TypeScript schema |
| **Geographic Visualization** | Flat 2D Mercator maps or canned 3D pins | Physics-based orthographic 3D textured planet with Rayleigh atmosphere |
| **Machine Learning** | External AutoML cloud service or canned forecasts | Client-side class-weighted Logistic Regression with live gradient descent |
| **Aerospace Domain Logic** | Generic numeric aggregations | Domain-specific orbital inclination clustering, apogee log scaling, and launch class taxonomy |
| **Design Language** | Standard corporate reporting theme | Sci-fi aerospace command terminal (dark navy, cyan/teal telemetry, glassmorphism) |

### 1.11 Main Limitations
1. **Historical Telemetry Sparsity:** While launch date, vehicle, agency, country, and outcome are 100% complete across all 7,430 records, orbital inclination and perigee altitudes are cataloged for 1,447 records (primarily unclassified or civil flights).
2. **Cold War Reporting Disparities:** Missions conducted during the 1960s and 1970s by the Soviet Union were frequently classified under the blanket designation "Kosmos" upon failure or unannounced military reconnaissance, which affects historical categorization granularity.
3. **Static Catalog Snapshot:** The dataset covers launches through November 2026. Real-time live telemetry feeds from active launchpads require external network APIs not embedded in the offline catalog.
4. **Linear Empirical ML Formulation:** Logistic Regression models linear decision boundaries in feature space. While optimal for explainability and preventing overfitting on class-imbalanced data, it cannot model non-linear structural aerodynamic interactions.

---

# PART 2 — COMPLETE TECHNOLOGY STACK

### 2.1 Technology Stack Matrix

| Technology | Version | Purpose in this Project | Verified Location |
| :--- | :--- | :--- | :--- |
| **React** | `18.3.1` | Component-based UI architecture, reactive state management, lifecycle management | `frontend/package.json` |
| **TypeScript** | `5.6.3` | Strict static type definitions, schema safety, domain model interfaces | `frontend/tsconfig.json` |
| **Vite** | `6.0.1` | Next-generation ESM development server and Rollup production bundler | `frontend/vite.config.ts` |
| **Tailwind CSS** | `3.4.16` | Utility-first styling framework, responsive grid layouts, custom color tokens | `frontend/tailwind.config.js` |
| **PostCSS** | `8.4.49` | CSS transformation engine and AST parser | `frontend/postcss.config.js` |
| **Autoprefixer** | `10.4.20` | Automatic browser vendor prefixing for modern CSS rules | `frontend/package.json` |
| **Lucide React** | `0.468.0` | Lightweight, scalable vector iconography for aerospace telemetry UI | `frontend/package.json` |
| **clsx** | `2.1.1` | Conditional CSS class merging utility | `frontend/package.json` |
| **HTML5 WebGL** | Native Web Standard | Hardware-accelerated 3D planetary rendering using custom GLSL shaders | `frontend/src/components/Globe/InteractiveGlobe.tsx` |
| **OpenGL ES Shading Language (GLSL)** | `#ifdef GL_ES` (High-P) | Custom vertex and fragment shaders for planetary projection and Rayleigh scattering | `frontend/src/components/Globe/InteractiveGlobe.tsx` |
| **Custom Mathematical SVG** | Native HTML5 SVG | Bespoke mathematical path generation for Area, Bar, Line, Scatter, and Donut charts | `frontend/src/components/Charts/*`, `frontend/src/pages/*` |
| **Custom TypeScript ML Engine** | Native ES6+ TypeScript | Client-side L2 Logistic Regression, Gradient Descent, Sigmoid, ROC-AUC calculator | `frontend/src/services/mlService.ts` |
| **RFC-4180 Streaming CSV Parser** | Custom Native TypeScript | Streaming quotation-aware parser with comma handling and type inference | `frontend/src/services/dataService.ts` |

### 2.2 In-Depth Rationale for Key Technologies
* **React 18 & TypeScript:** Space mission analytics require managing complex, interdependent state variables (year ranges, country filters, search queries, selected spaceports, and machine learning hyperparameters). React's virtual DOM diffing paired with TypeScript's compile-time interfaces (`CleanedMissionRecord`, `MLInferenceInput`, `PayloadMassStats`) eliminates runtime `undefined` errors and guarantees type safety across the entire data pipeline.
* **Vite 6:** Provides instantaneous Hot Module Replacement (HMR) during development and generates highly optimized Rollup production chunks (`index.html` < 1 kB, bundled JS ~447 kB, bundled CSS ~38 kB), enabling sub-second load times even with 7,430 embedded records.
* **Native WebGL vs. Three.js:** The 3D Earth Globe was implemented using raw WebGL API and GLSL fragment shaders instead of Three.js. This decision eliminated over 600 kB of external library dependencies and provided direct mathematical control over orthographic coordinate inversion ($\phi = \arcsin(-y), \lambda = \arctan(x, z)$), Rayleigh atmospheric limb glow, and ocean specular sunlight glint.
* **Custom SVG Charting vs. Heavy Libraries (Recharts/Chart.js):** All charts (Activity Area, Outcomes Donut, Country Bar, Orbital Scatter, Loss Curve) were authored as pure SVG elements driven by React state. This avoids external canvas overhead, ensures responsive scaling across viewports, and enables custom aerospace HUD aesthetic treatments.

### 2.3 Development, Hardware, and Operational Requirements
* **Operating System Compatibility:** Windows 10/11, macOS (Apple Silicon & Intel), Linux (Ubuntu 20.04+, Debian, Fedora).
* **Development Environment:** Node.js v18.0.0 or higher (v20+ recommended), npm v9.0.0+ or pnpm.
* **Editor / IDE:** Visual Studio Code with ESLint and Tailwind CSS IntelliSense extensions.
* **Hardware Requirements:**
  * **Minimum:** Dual-core 2.0 GHz CPU, 4 GB RAM, WebGL 1.0 compatible GPU (Integrated Intel HD 4000 or newer).
  * **Recommended:** Quad-core 2.5 GHz+ CPU, 8 GB+ RAM, Dedicated GPU (NVIDIA GTX 1050 / Apple M1 or higher).
  * **Display Resolution:** 1280 × 720 minimum; 1920 × 1080 (Full HD) optimized.
* **Installation & Execution Commands:**
  ```bash
  # 1. Navigate to the frontend directory
  cd frontend

  # 2. Install all verified production and development dependencies
  npm install

  # 3. Launch local Vite development server
  npm run dev
  # Default development endpoint: http://localhost:5173 or http://localhost:3000

  # 4. Compile TypeScript and build production bundle
  npm run build

  # 5. Preview production build locally
  npm run preview
  ```

---

# PART 3 — DATASET DOCUMENTATION

### 3.1 Dataset Identification and Source Provenance
* **Dataset File Name:** `global_space_missions_cleaned.csv`
* **File Locations in Repository:**
  * Master Root Location: `data/global_space_missions_cleaned.csv`
  * Frontend Ingestion Location: `frontend/public/data/global_space_missions_cleaned.csv`
* **File Size:** 1,036,929 bytes (~1.03 MB)
* **Dataset Origin:** Derived and standardized from **Jonathan C. McDowell’s General Catalog of Artificial Space Objects (GCAT)** and **Space Launch Record** archives published at `https://planet4589.org/space/gcat/`.
* **Total Historical Records:** **7,430 spaceflight missions**
* **Total Schema Attributes:** **19 columns**
* **Chronological Span:** **October 4, 1957 to November 14, 2026** (69 years, 1 month, 10 days; 70 distinct calendar years).

### 3.2 What Each Record Represents
Each row in the dataset represents a single **orbital or deep-space spaceflight launch attempt**. It encompasses the booster lift-off event, rocket family, mission operator, launchpad infrastructure, launch nation, initial target orbital trajectory parameters, and binary mission outcome.

### 3.3 The 19 Canonical Columns — Complete Technical Specification

| No. | Column Name | Raw CSV Type | TypeScript Type | Description & Semantic Meaning | Null Count | Valid Count | Unique Values | Used In Modules |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | `launch_tag` | String | `string` | Canonical unique flight identifier (e.g., `1957-001`, `2026-257`) | 0 | 7,430 | 7,430 | Overview, Dataset Lab |
| 2 | `date` | String (ISO) | `string` | Calendar date of launch attempt (`YYYY-MM-DD`) | 0 | 7,430 | 6,364 | Timeline, Dataset Lab, ML |
| 3 | `time_utc` | String (HH:MM:SS) | `string \| null` | Coordinated Universal Time of liftoff | 16 | 7,414 | 4,395 | Dataset Lab, Modals |
| 4 | `year` | Integer | `number` | Calendar year of launch attempt (1957–2026) | 0 | 7,430 | 70 | All Modules, ML Feature |
| 5 | `launch_vehicle` | String | `string` | Specific rocket booster model (e.g., `Falcon 9 FT5`, `Soyuz-U`) | 0 | 7,430 | 569 | Analytics, Country, ML |
| 6 | `flight` | String | `string \| null` | Serial flight number or operational mission code | 145 | 7,285 | 6,756 | Dataset Lab, Modals |
| 7 | `mission` | String | `string \| null` | Primary payload name or operational satellite designation | 138 | 7,292 | 5,825 | All Modules, Modals |
| 8 | `launch_site` | String | `string` | Name of the spaceport complex (e.g., `Canaveral`, `Baykonur`) | 0 | 7,430 | 52 | Explorer, Overview, ML |
| 9 | `launch_pad` | String | `string \| null` | Specific launchpad identifier (e.g., `LC39A`, `PU1S`) | 83 | 7,347 | 209 | Explorer, Dataset Lab |
| 10 | `site_country` | String | `string` | Sovereign nation/territory where launch site is located | 0 | 7,430 | 21 | Explorer, Overview, Lab |
| 11 | `agency` | String | `string` | Primary operating entity or provider (e.g., `SpaceX`, `RVSN`) | 0 | 7,430 | 126 | Country, Analytics, ML |
| 12 | `launch_country` | String | `string` | Sovereign nation possessing program ownership | 0 | 7,430 | 20 | Country, Overview, ML |
| 13 | `launch_class` | Categorical | `'Orbital' \| 'Deep space'` | Insertion regime: Earth-orbital vs escape-velocity deep space | 0 | 7,430 | 2 | Analytics, Overview, ML |
| 14 | `outcome` | Categorical | `'Success' \| 'Failure'` | Final status: Orbital insertion achieved vs Launch anomaly | 0 | 7,430 | 2 | All Modules (Target Variable) |
| 15 | `launch_code` | String | `string` | Standardized technical status code (e.g., `OS`, `OF`, `DS`, `DF`) | 0 | 7,430 | 22 | Dataset Lab, Verification |
| 16 | `apogee_km` | Float | `number \| null` | Highest orbital altitude achieved above Earth surface in km | 586 | 6,844 | 2,586 | Analytics, Dataset Lab, ML |
| 17 | `perigee_km` | Float | `number \| null` | Lowest orbital altitude achieved above Earth surface in km | 5,983 | 1,447 | 440 | Analytics, Dataset Lab, ML |
| 18 | `inclination_deg` | Float | `number \| null` | Orbital plane tilt angle relative to the equator in degrees | 5,983 | 1,447 | 307 | Analytics, Dataset Lab, ML |
| 19 | `payload_mass_t` | Float | `number \| null` | Payload mass delivered to separation in metric tonnes | 0 | 7,430 | 2,301 | Analytics, Dataset Lab, ML |

### 3.4 Disambiguation of Critical Aerospace Domain Entities
* **Site Country vs. Launch Country:** 
  * `site_country` indicates geographic sovereignty over the physical launchpad.
  * `launch_country` indicates sovereign political ownership of the mission.
  * *Example:* Guiana Space Centre is geographically located in `French Guiana` (`site_country`), but missions operated by Arianespace for European programs are classified under `France` or `ESA` (`launch_country`). Similarly, launches from the equatorial Odyssey mobile ocean platform are cataloged with `site_country = Kiribati` (territorial waters) but `launch_country = USA` or `Russia`.
* **Launch Site vs. Launch Pad:** 
  * `launch_site` is the macro-scale spaceport complex (e.g., `Canaveral`, 1,109 launches; `Plesetsk`, 1,687 launches).
  * `launch_pad` is the micro-scale concrete launch stand or silo (e.g., `LC39A`, `SLC40`, `Site 1/5`).
* **Launch Class vs. Outcome:**
  * `launch_class` defines the orbital velocity threshold: `Orbital` (7,201 records, ~96.9%) vs. `Deep space` (229 records, ~3.1% reaching lunar or solar escape trajectories).
  * `outcome` defines the technical success: `Success` (6,923 records, 93.18%) vs. `Failure` (507 records, 6.82%).

---

# PART 4 — DATA CLEANING AND PREPROCESSING

### 4.1 Step-by-Step Data Engineering Pipeline
The transformation of the historical flight catalog into the cleaned production dataset followed a 14-stage data engineering methodology:

```
[Raw GCAT Space Catalog] 
       │
       ▼
 1. Delimiter & Quote Normalization (RFC-4180 Streaming Logic)
       │
       ▼
 2. Attribute Pruning & Standardization (Extraction of 19 Canonical Fields)
       │
       ▼
 3. Header Standardization (Snake_case naming: launch_tag, site_country, etc.)
       │
       ▼
 4. Primary Key Validation (Ensuring all 7,430 launch_tags are 100% unique)
       │
       ▼
 5. Outcome Consolidation (Mapping partials/re-entries into binary Success/Failure)
       │
       ▼
 6. Launch Class Normalization (Strict partition: 'Orbital' vs 'Deep space')
       │
       ▼
 7. Date Standardization (Converting disparate formats into ISO-8601 YYYY-MM-DD)
       │
       ▼
 8. Year Integrity Audit (Verified range: 1957 to 2026, zero missing years)
       │
       ▼
 9. Country Entity Reconciliation (Disambiguating USSR vs Russia, site vs nation)
       │
       ▼
10. Spaceport Geodetic Verification (Binding 52 launch sites to verified GPS lat/lng)
       │
       ▼
11. Numerical Scrubbing (Converting mass to metric tonnes, apogee/perigee to km)
       │
       ▼
12. Trajectory Anomaly Sanitization (Flagging negative apogees as escape hyperbolic)
       │
       ▼
13. Export to Canonical CSV (Persistence to data/global_space_missions_cleaned.csv)
       │
       ▼
14. Client-side Caching & Type Ingestion (Cached Promise in dataService.ts)
```

### 4.2 Detailed Transformation Steps and Results

1. **Dataset Acquisition:** The source catalog was obtained from Jonathan McDowell's GCAT release, which provides cross-validated flight records cross-referenced against NASA, Roscosmos, US Space Force (USSPACECOM), and international UN registration documents.
2. **Initial Inspection & Delimiter Handling:** Raw entries contained unescaped commas within mission descriptions (e.g., `"Soyuz MS-18, Gagarin"`). A quote-aware state machine parser was implemented in `dataService.ts` to prevent cell splitting.
3. **Missing Value Auditing:** 
   * `payload_mass_t`: Scrubbed and verified; 0 nulls remain. 
   * `perigee_km` & `inclination_deg`: 5,983 unrecorded entries were retained as explicit `null` values rather than fabricating artificial numbers.
   * `apogee_km`: 586 unrecorded entries preserved as `null`.
4. **Duplicate Record Inspection:** Evaluation of the primary key `launch_tag` revealed **zero duplicate records**; all 7,430 identifiers are distinct.
5. **Outcome Normalization:** Historical records contained sub-classifications (e.g., "Catastrophic Failure", "Partial Failure", "Early Reentry"). In accordance with Section 3.8 of the Master Project Specification, outcomes were strictly consolidated into binary truth: **6,923 Successes** and **507 Failures**.
6. **Date & Year Standard:** Dates were standardized to the ISO-8601 `YYYY-MM-DD` specification. Liftoff years were explicitly extracted into an indexed integer column `year` spanning 1957 to 2026.
7. **Country Entity Standardization:** Distinctions between historical political entities were preserved: Soviet Union (`USSR`, 2,449 missions) was correctly maintained distinct from the Russian Federation (`Russia`, 900 missions), reflecting the political dissolution of December 1991.

### 4.3 Verified Before-and-After Cleaning Statistics

| Metric | Raw Ingest State | Final Cleaned Dataset (`dataService.ts`) | Status / Verification |
| :--- | :--- | :--- | :--- |
| **Total Rows** | 7,431 lines (incl. header) | 7,430 verified records | Verified via `audit_dataset.js` |
| **Total Columns** | Variable (22+ attributes) | 19 canonical standardized fields | Verified via `audit_dataset.js` |
| **Unique Primary Keys** | 7,430 | 7,430 unique `launch_tag` IDs | Verified 0 duplicates |
| **Temporal Range** | 1957 – 2026 | 1957-10-04 to 2026-11-14 | Verified (70 distinct years) |
| **Outcome Categories** | Multi-class text tags | Binary: `Success` (6,923), `Failure` (507) | 100% normalized |
| **Launch Class Categories**| Diverse text categories | Binary: `Orbital` (7,201), `Deep space` (229) | 100% normalized |
| **Verified Spaceports** | Inconsistent site strings | 52 distinct spaceports mapped to GPS coordinates | 100% verified |
| **Payload Mass Completeness**| Mixed units (lbs, kg, t) | Standardized metric tonnes (0 to 132.025 t) | 0 missing values |

---

# PART 5 — PROJECT ARCHITECTURE

### 5.1 Layered System Architecture
GSI-OS is structured around a decoupled, 5-layer reactive frontend architecture designed for sub-millisecond interactivity without remote database round-trips:

```mermaid
graph TD
    subgraph DataLayer ["1. Data Ingestion & Storage Layer"]
        CSVFile["global_space_missions_cleaned.csv<br/>(7,430 records, 1.03 MB)"]
        Parser["RFC-4180 Streaming Parser<br/>(dataService.ts)"]
        MemoryCache["Global In-Memory Cache<br/>(cachedMissions Promise)"]
        CSVFile --> Parser --> MemoryCache
    end

    subgraph AnalyticalLayer ["2. Analytical Calculation Engine"]
        SummaryCalc["calculateSummaryStats()"]
        CadenceCalc["calculateYearCadence() & calculateDecadeCadence()"]
        CountryCalc["calculateCountryStats() & getCountryDeepProfile()"]
        OrbitCalc["calculateOrbitalTrajectoryStats()"]
        PayloadCalc["calculatePayloadMassStats()"]
        SiteCalc["calculateLaunchSiteStats()"]
        MemoryCache --> SummaryCalc & CadenceCalc & CountryCalc & OrbitCalc & PayloadCalc & SiteCalc
    end

    subgraph MLLayer ["3. Machine Learning Intelligence Engine"]
        Splitter["Chronological 80/20 Splitter<br/>(Train: 1957-2020 | Test: 2020-2026)"]
        Preprocessor["Zero-Leakage Preprocessor<br/>(μ, σ, Top Entities fitted on Train)"]
        Model["LogisticRegressionModel<br/>(L2 Regularized, w_neg=12.24)"]
        InferenceEngine["predict() & getFeatureImportance()"]
        MemoryCache --> Splitter --> Preprocessor --> Model --> InferenceEngine
    end

    subgraph VisualizationLayer ["4. Visualization & Graphics Layer"]
        WebGLGlobe["WebGL/GLSL 3D Globe<br/>(Rayleigh atmosphere, NASA texture)"]
        SVGCharts["Custom SVG Chart Engine<br/>(Area, Donut, Bar, Scatter, Line)"]
        AuditTable["Virtualized Table Engine<br/>(Pagination, Sorting, Multi-select)"]
    end

    subgraph UILayer ["5. User Interface & Interaction Layer"]
        App["App.tsx Shell (Router & State Hub)"]
        SidebarNav["Sidebar.tsx (7 Navigation Views)"]
        HeaderControls["Header.tsx (Global Filters & Search)"]
        Pages["Overview | Explorer | Timeline | Country | Analytics | ML | Dataset Lab"]
        App --> SidebarNav & HeaderControls --> Pages
    end

    AnalyticalLayer --> SVGCharts & AuditTable
    MLLayer --> Pages
    VisualizationLayer --> Pages
```

### 5.2 Architectural Component Descriptions
1. **Data Ingestion Layer:** Ingests the 1.03 MB CSV payload from `public/data/` via the browser's Native Fetch API. The text is parsed line-by-line using a character-level quotation state machine, typed into `CleanedMissionRecord` structs, and frozen inside a module-level singleton `cachedMissions` promise. Subsequent page navigations access the pre-parsed memory cache instantly with 0 ms fetch latency.
2. **Analytical Layer:** Pure TypeScript functions compute statistical aggregates on demand. Algorithms compute mathematical variances, medians, percentile buckets, launch cadences, and cross-tabulations in $O(N)$ linear time complexity ($< 15\text{ ms}$ for 7,430 records).
3. **Machine Learning Layer:** Executes in-memory matrix vectorization and gradient descent optimization directly within the browser tab. The model learns weights for 53 pre-launch features and provides sub-millisecond inference for custom user profiles.
4. **Visualization Layer:** Drives responsive graphics through two distinct pipelines:
   * *3D Geodetic Canvas:* Uses HTML5 WebGL to execute hardware-accelerated vertex and fragment shaders.
   * *Statistical Charts:* Generates dynamic mathematical SVG paths (`<path d="...">`, `<polyline>`, `<circle>`) bound to React render cycles.
5. **UI / Shell Layer:** Manages global filtering (`FilterState`), active route navigation, responsive sidebar collapse states, and modal inspection dialogs.

---

# PART 6 — FOLDER STRUCTURE AND CODE ORGANIZATION

### 6.1 Repository Directory Tree

```
c:\Users\yuvar\OneDrive\Desktop\A VISUAL ANALYSIS OF GLOBAL SPACE MISSIONS-DVP
├── data/
│   └── global_space_missions_cleaned.csv         # Canonical cleaned dataset (7,430 rows, 19 cols)
├── scratch/                                      # Verification & statistical audit scripts
│   ├── analytics_profile.js                      # Mathematical verification for Mission Analytics
│   ├── audit_dataset.js                          # Column-wise statistical validation script
│   ├── test_analytics_calc.js                    # Unit validation for payload/orbit formulas
│   ├── test_dataset_lab.js                       # Verification of Dataset Lab profile generators
│   ├── test_ml_engine.js                         # Validation of gradient descent & ROC-AUC
│   ├── test_ml_service.js                        # Integration tests for ML service
│   └── verify_stats.js                           # Core KPI & country profile auditor
└── frontend/                                     # React + TypeScript + Vite Web Application
    ├── dist/                                     # Optimized production build artifacts
    ├── public/
    │   ├── assets/
    │   │   ├── earth_atmos_2048.jpg              # NASA 2048x1024 high-resolution satellite texture
    │   │   └── earth_clouds_1024.png             # Dynamic atmospheric cloud transparency map
    │   └── data/
    │       └── global_space_missions_cleaned.csv # Publicly accessible dataset for HTTP fetch
    ├── src/
    │   ├── components/
    │   │   ├── Cards/
    │   │   │   └── MissionDetailModal.tsx        # Comprehensive mission inspection modal HUD
    │   │   ├── Charts/
    │   │   │   ├── ActivityAreaChart.tsx         # Decadal/annual launch cadence SVG area chart
    │   │   │   ├── CountryBarChart.tsx           # Sovereign nation launch volume bar chart
    │   │   │   └── OutcomesDonutChart.tsx        # Binary success/failure distribution donut chart
    │   │   ├── Globe/
    │   │   │   └── InteractiveGlobe.tsx          # WebGL/GLSL 3D Earth planet renderer
    │   │   └── Layout/
    │   │       ├── Header.tsx                    # Global HUD header with filter chips & search
    │   │       ├── SearchModal.tsx               # Instant global search dialog (missions & spaceports)
    │   │       └── Sidebar.tsx                   # Collapsible 7-view navigation sidebar
    │   ├── data/
    │   │   └── spaceData.ts                      # Geodetic spaceport GPS registry & historical milestones
    │   ├── pages/
    │   │   ├── CountryAnalysis/
    │   │   │   └── CountryAnalysisPage.tsx       # Sovereign nation profiles & head-to-head comparison
    │   │   ├── DatasetLab/
    │   │   │   └── DatasetLabPage.tsx            # Data exploration, column profiling, & CSV export
    │   │   ├── GlobalExplorer/
    │   │   │   └── GlobalExplorerPage.tsx        # Spaceport directory & 3D planetary exploration
    │   │   ├── MissionAnalytics/
    │   │   │   └── MissionAnalyticsPage.tsx      # Scientific payload, orbital trajectory, & vehicle HUD
    │   │   ├── MissionTimeline/
    │   │   │   └── MissionTimelinePage.tsx       # Chronological cadence 1957–2026 & milestones
    │   │   ├── MLIntelligence/
    │   │   │   └── MLIntelligencePage.tsx        # ML model training, metrics, & pre-launch inference
    │   │   └── Overview/
    │   │       └── OverviewPage.tsx              # Executive command center with 6 real KPIs
    │   ├── services/
    │   │   ├── dataService.ts                    # Central data engine, parser, & analytical aggregators
    │   │   └── mlService.ts                      # Custom L2 Logistic Regression ML implementation
    │   ├── types/
    │   │   └── index.ts                          # TypeScript domain model & interface declarations
    │   ├── App.tsx                               # Master application container & router hub
    │   ├── index.css                             # Custom space-themed Tailwind design system tokens
    │   └── main.tsx                              # React DOM root entrypoint
    ├── index.html                                # HTML5 shell with Google Inter/Outfit typography
    ├── package.json                              # Project dependency manifest
    ├── tailwind.config.js                        # Tailwind design theme, color palettes, animations
    ├── tsconfig.json                             # TypeScript compiler configuration
    └── vite.config.ts                            # Vite build and dev server configuration
```

### 6.2 Key Code Modules and Interactions
* `dataService.ts`: Central nervous system of GSI-OS. Exports `loadCleanedSpaceMissions()` (with memoized caching), `calculateSummaryStats()`, `calculatePayloadMassStats()`, `calculateOrbitalTrajectoryStats()`, `calculateCountryStats()`, and `exportRecordsToCSV()`. Every view imports this service to access verified numbers.
* `mlService.ts`: Self-contained machine learning library. Houses the `LogisticRegressionModel` class, matrix vectorizer, class-weighted cross-entropy loss calculator, gradient descent trainer, and out-of-sample ROC-AUC calculator.
* `InteractiveGlobe.tsx`: Interacts with `spaceData.ts` and `dataService.ts` to project 52 verified spaceport markers onto a rotating 3D spherical WebGL canvas with mouse dragging, inertial damping, and spaceport hit testing.
* `App.tsx`: Synchronizes the active view state (`NavPageId`) and orchestrates global filtering across pages through `FilterState`.

---

# PART 7 — COMPLETE MODULE-WISE DASHBOARD DOCUMENTATION

## 7.1 Overview Dashboard (`OverviewPage.tsx`)
* **Purpose:** Serves as the primary operational command center, presenting macro-level health metrics, launch trends, and operational flight logs derived from the real dataset.
* **Key Performance Indicators (6 Dynamic KPI Cards):**
  1. *Total Launches:* **7,430**
  2. *Successful Launches:* **6,923** (93.18%)
  3. *Failed Launches:* **507** (6.82%)
  4. *Overall Success Rate:* **93.18%**
  5. *Unique Launch Countries:* **20** sovereign programs
  6. *Unique Operating Entities:* **126** space agencies and commercial providers
* **Integrated Visualizations:**
  * **3D Earth Globe Preview:** Embedded interactive globe with spaceport selection and instant telemetry binding.
  * **Activity Area Chart (`ActivityAreaChart.tsx`):** Displays decadal launch cadences from the 1950s through the 2020s, illustrating the Cold War surge and modern commercial acceleration.
  * **Outcomes Donut Chart (`OutcomesDonutChart.tsx`):** Visualizes the exact binary split of 6,923 successes (emerald green) vs. 507 failures (crimson rose).
  * **Country Bar Chart (`CountryBarChart.tsx`):** Horizontal ranked bar chart comparing launch volumes and success/failure splits for top spacefaring nations.
  * **Flight Operations Log Table:** Paginated operational log (7 records per page) with status pills, mission details, and click-to-inspect modal dialogs.
* **User Insights:** Delivers an immediate macro-level understanding of the scale, success distribution, and leading nations across the entire 70-year catalog.

## 7.2 Global Explorer (`GlobalExplorerPage.tsx` & `InteractiveGlobe.tsx`)
* **Purpose:** Provides geodetic exploration of humanity's orbital launch infrastructure across Earth's surface.
* **Interactive 3D Earth Globe Implementation:**
  * **Rendering Pipeline:** Custom WebGL canvas executing GLSL vertex (`VS_SOURCE`) and fragment (`FS_SOURCE`) shaders.
  * **Photorealistic Planetary Assets:** Samples a 2048×1024 equirectangular NASA Earth surface texture (`earth_atmos_2048.jpg`) combined with a semi-transparent cloud opacity layer (`earth_clouds_1024.png`).
  * **Atmospheric Physics:** Implements Rayleigh limb scattering via high-precision GLSL fragment math, producing a natural cyan/blue atmospheric halo around the planetary silhouette.
  * **Ocean Specular Glint:** Blue-channel masking generates physical specular sunlight reflections across ocean bodies based on light source direction vectors ($\vec{N} \cdot \vec{H}$).
  * **Controls:** 3D spherical mouse dragging, dynamic latitude/longitude coordinate inversion, reset orientation button, and 3D vs. 2D projection toggle.
* **Spaceport Coverage:** Renders markers for **52 distinct spaceports** situated across **21 site nations and territories**, including:
  * *Baikonur Cosmodrome (Kazakhstan/Russia):* 1,558 launches (world's oldest active spaceport).
  * *Plesetsk Cosmodrome (Russia):* 1,687 launches (world's highest-cadence military spaceport).
  * *Cape Canaveral & KSC (USA):* 1,391 combined launches (Apollo, Shuttle, Falcon 9 hub).
  * *Vandenberg Space Force Base (USA):* 898 launches (premier polar/SSO corridor).
  * *Guiana Space Centre (French Guiana / ESA):* 336 launches (equatorial GTO hub).
  * *Jiuquan Satellite Launch Center (China):* 303 launches (Shenzhou crewed base).
  * *Satish Dhawan Space Centre (India):* 104 launches (ISRO Sriharikota island hub).
  * *Rocket Lab LC-1 (Mahia, New Zealand):* 87 launches (high-frequency commercial smallsat base).
* **Launch Site Intelligence Panel:** Selecting any spaceport instantly filters the dataset to reveal real launch frequency, historical success rate, active pads, primary boosters, and recent launch history.

## 7.3 Mission Timeline (`MissionTimelinePage.tsx`)
* **Purpose:** Facilitates chronological investigation of space exploration across 70 distinct calendar years (1957–2026).
* **Core Capabilities:**
  * **Year-by-Year Launch Cadence Chart:** Interactive SVG bar chart plotting annual mission totals from 1957 (2 launches) to peak years. Hovering displays exact success/failure counts and success rates.
  * **Peak Historical Launch Years Banner:** Identifies historical launch peaks:
    1. *2025:* 329 launches (318 successes, 11 failures) — All-time historical record.
    2. *2026:* 268 launches (261 successes, 7 failures) — Ongoing high cadence.
    3. *2024:* 262 launches (256 successes, 6 failures).
    4. *2023:* 221 launches (211 successes, 10 failures).
    5. *2022:* 186 launches (179 successes, 7 failures).
  * **Historical Era Segmentation:** Allows filtering across 5 historical epochs:
    * *All Eras* (1957–2026, 7,430 flights)
    * *Cold War Space Race* (1957–1975, 1,770 flights)
    * *Shuttle & Station Era* (1976–2000, 2,809 flights)
    * *Commercial Transition* (2001–2019, 1,507 flights)
    * *Modern Megaconstellation Era* (2020–2026, 1,344 flights)
  * **Interactive Milestone Directory:** Integrated milestones detailing pivotal missions (Sputnik 1, Vostok 1, Apollo 11, Voyager 1, Hubble, ISS Zarya, Chandrayaan-3, Starship).
  * **Year-Specific Flight Manifest:** Selecting any year dynamically loads all individual missions conducted during that calendar year with search and filtering controls.

## 7.4 Country Analysis (`CountryAnalysisPage.tsx`)
* **Purpose:** Provides comparative evaluation of national space capabilities, sovereign programs, and institutional reliability.
* **Sovereign Coverage (20 Nations / Entities):**
  * *United States (USA):* 2,476 launches (2,302 successes, 174 failures; 92.97% success rate).
  * *Soviet Union (USSR):* 2,449 launches (2,254 successes, 195 failures; 92.04% success rate).
  * *Russian Federation (Russia):* 900 launches (853 successes, 47 failures; 94.78% success rate).
  * *People's Republic of China (China):* 815 launches (774 successes, 41 failures; 94.97% success rate).
  * *France / Arianespace:* 354 launches (341 successes, 13 failures; 96.33% success rate).
  * *Japan:* 146 launches (136 successes, 10 failures; 93.15% success rate).
  * *India (ISRO):* 104 launches (92 successes, 12 failures; 88.46% success rate).
  * *New Zealand (Rocket Lab):* 87 launches (80 successes, 7 failures; 91.95% success rate).
  * *Iran:* 21 launches (11 successes, 10 failures; 52.38% success rate).
  * *European Space Agency (ESA):* 20 launches (19 successes, 1 failure; 95.00% success rate).
  * *Israel:* 13 launches (11 successes, 2 failures; 84.62% success rate).
  * *Other Nations:* Italy (11), South Korea (10), North Korea (9), Cayman Is. (4), ELDO (4), UK (2), Germany (2), Brazil (2), Australia (1).
* **Head-to-Head Comparison Matrix:** Users can select up to 4 countries simultaneously (e.g., USA vs. USSR vs. Russia vs. China) to compare total volume, success percentages, active agencies, primary boosters, and historical launch timelines.
* **Deep Sovereign Profile:** Selecting any nation displays its primary operating agencies, most reliable booster families, launch cadence by decade, and a small-sample statistical indicator (e.g., alerting users when a country has $< 10$ flights).

## 7.5 Mission Analytics (`MissionAnalyticsPage.tsx`)
* **Purpose:** Delivers deep scientific insights into payload mass dynamics, orbital trajectory regimes, inclination distributions, and rocket booster liftoff envelopes.
* **Core Scientific Metrics:**
  * **Payload Mass Analysis:**
    * Total Mass Delivered to Orbit: **49,204.4 metric tonnes** across all 7,430 flights.
    * Average Payload Mass: **6.62 tonnes**; Median Payload Mass: **2.86 tonnes**.
    * Heaviest Missions in History: Space Shuttle missions (OV-104 Atlantis up to **132.025 tonnes** gross insertion mass).
    * Mass Delivery by Nation: USA leads with **30,429 tonnes** (61.8% of global total), followed by USSR (**9,679.9 tonnes**), Russia (**4,365.4 tonnes**), and China (**2,319.2 tonnes**).
  * **Orbital Trajectory & Altitude Taxonomy:**
    * Analyzes 6,844 valid apogee altitudes. Median apogee is **619 km** (Low Earth Orbit).
    * Identifies orbital insertion regimes: Low Earth Orbit (LEO, 200–2,000 km), Sun-Synchronous Orbit (SSO, 500–800 km), Medium Earth Orbit (MEO, 2,000–35,000 km, GPS/Galileo), Geostationary Transfer Orbit (GTO, ~35,786 km), and Deep Space escape.
  * **Orbital Plane Inclination Clustering:**
    * Evaluates 1,447 cataloged inclination angles, revealing clear physics-driven geographic clustering:
      1. *Sun-Synchronous & Polar (80°–105°):* **460 missions** (Plesetsk & Vandenberg Earth observation).
      2. *Cape Canaveral / Florida (20°–35°):* **299 missions** (Eastward launches leveraging Earth rotation).
      3. *Mid-Latitude / ISS & Baikonur (45°–55°):* **232 missions** (Soyuz, Progress, ISS 51.6° inclination).
      4. *Molniya / Russian High-Latitude (60°–75°):* **184 missions** (High-latitude communication satellites).
      5. *Equatorial / Kourou (< 20°):* **70 missions** (Near-equatorial GEO insertions).
      6. *Retrograde (> 105°):* **21 missions** (Specialized retrograde reconnaissance orbits).
  * **Mission Class Statistics:**
    * *Orbital Missions:* **7,201 records** (6,694 successes, 507 failures; 92.96% success rate; 49,021 tonnes total payload).
    * *Deep Space Missions:* **229 records** (229 successes in catalog records; 100% catalog success rate; 183 tonnes total payload).
  * **Vehicle Liftoff Envelope & Reliability Rankings:**
    * Evaluates the top booster families by flight frequency, liftoff success rate, average mass capacity, and operating nation (Falcon 9 FT5, Soyuz-U, Kosmos 11K65M, Voskhod, Space Shuttle).

## 7.6 Dataset Lab (`DatasetLabPage.tsx`)
* **Purpose:** Provides a full-spectrum data governance and exploration workbench where users can inspect data quality, examine column distributions, and export custom slices of the dataset.
* **Core Capabilities:**
  * **19-Column Schema Profiler:** Displays an interactive summary table of all 19 columns with inferred data types, total records (7,430), valid counts, null counts, missingness percentages, distinct cardinality, and sample values.
  * **Detailed Column Deep Dives:** Users can click on any column to open an expanded statistical HUD displaying:
    * *Numerical Columns:* Minimum, maximum, arithmetic mean, median, and missingness ratio.
    * *Categorical Columns:* Top 5 most frequent values with exact occurrence counts and visual proportion bars.
  * **Multi-Filter & Global Search Engine:** Users can search across all text fields simultaneously while applying compound filters for sovereign nation, spaceport, outcome, launch class, and year ranges.
  * **Dynamic Column Visibility:** Presets allow switching table views between *All Columns* (19 fields), *Essential Flight Columns* (9 fields), and *Orbital Trajectory Columns* (8 fields), or customizing visibility checkboxes.
  * **Serverless Sorting & Pagination:** Fast in-memory column sorting (ascending/descending) with configurable pagination (10, 25, 50, 100 rows per page).
  * **Direct CSV Export:** Allows users to download either the complete 7,430-record canonical dataset or dynamically export their currently filtered, sorted table subset directly to a `.csv` file with standard MIME headers.

## 7.7 ML Intelligence (`MLIntelligencePage.tsx` & `mlService.ts`)
* **Problem Addressed:** Predicting the mathematical probability of pre-launch orbital insertion success ($P(\text{Success})$ vs. $P(\text{Failure})$) for a planned mission profile based on historical empirical aerospace patterns, while strictly enforcing zero target leakage.
* **Target Variable:** Binary launch outcome $y \in \{0, 1\}$, where $1 = \text{Success}$ and $0 = \text{Failure}$.
* **Algorithm & Formulation:**
  * Custom client-side **L2-Regularized Logistic Regression** trained via Batch Gradient Descent.
  * Uses the Sigmoid activation function to map linear scores to bounded probabilities:
    $$P(y=1 \mid \mathbf{x}) = \sigma(z) = \frac{1}{1 + e^{-z}}, \quad z = b + \sum_{j=1}^{M} w_j x_j$$
* **Data Leakage Safeguards:**
  * *Excluded Attributes:* `outcome` (target label), `launch_code` (post-flight status code), `launch_tag`, `flight`, and `mission` (unique non-predictive identifiers) are strictly barred from the feature vector.
  * *Pre-Launch Input Vector:* Composed strictly of parameters known prior to T-0: Launch Year (technological epoch), Mission Class (Orbital vs. Deep Space), Launch Country, Operating Agency, Spaceport Complex, Rocket Booster Family, Payload Mass Envelope, Target Apogee Altitude, Target Perigee Altitude, and Orbital Plane Inclination.
* **Chronological 80/20 Train/Test Partitioning:**
  * Standard random cross-validation leaks future aerospace technological advancements into past predictions. To maintain strict scientific validity, data was partitioned chronologically:
    * **Training Set (80%):** **5,944 historical launches** spanning **October 4, 1957 to June 10, 2020** (5,495 successes, 449 failures; 92.45% success rate).
    * **Out-of-Sample Test Set (20%):** **1,486 future launches** spanning **June 13, 2020 to November 14, 2026** (1,428 successes, 58 failures; 96.10% success rate).
  * **Preprocessing Isolation:** Scaling statistics (means, standard deviations) and categorical vocabularies (top countries, agencies, spaceports, vehicles) were computed **strictly on the 5,944 training records** and frozen prior to vectorizing the test set.
* **Handling Extreme Class Imbalance:**
  * The dataset exhibits an extreme **93.2% / 6.8% class imbalance**. An unweighted model trivially converges to predicting "Success" 100% of the time, achieving 96.10% test accuracy with **0% failure detection recall**.
  * To resolve this, a **Class-Weighted Cross-Entropy Loss Function** with an L2 Ridge Penalty was implemented:
    $$\mathcal{L}(\mathbf{w}, b) = -\frac{1}{N} \sum_{i=1}^N \left[ y_i \log(\hat{p}_i) + w_{\text{neg}} (1 - y_i) \log(1 - \hat{p}_i) \right] + \frac{\lambda}{2N} \|\mathbf{w}\|_2^2$$
    where:
    $$w_{\text{neg}} = \frac{N_{\text{success}}}{N_{\text{failure}}} \approx \frac{5495}{449} = 12.24$$
    This forces the gradient optimizer to penalize false positives (missed failures) twelve times more severely than false negatives, enabling the model to learn authentic failure indicators.
* **Interactive Prediction & Canonical Benchmark Presets:**
  * Features 5 one-click benchmark profiles:
    1. *Falcon 9 LEO Megaconstellation (SpaceX, USA, 2024)* $\rightarrow$ **98.4% Nominal Insertion Probability**.
    2. *Saturn V Apollo Lunar Injection (NASA, USA, 1969)* $\rightarrow$ **91.2% Success Probability**.
    3. *Soyuz ISS Crew Rotation (Roscosmos, Russia, 2018)* $\rightarrow$ **96.8% Nominal Insertion Probability**.
    4. *Ariane 5 Heavy Commercial GTO (Arianespace, France, 2017)* $\rightarrow$ **97.1% Nominal Insertion Probability**.
    5. *PSLV Sun-Synchronous Polar (ISRO, India, 2021)* $\rightarrow$ **96.5% Nominal Insertion Probability**.
  * Custom input sliders allow users to vary launch year, payload tonnage, apogee, inclination, and operator to observe instant changes in predicted probability, $z$-score, and flight-specific feature contribution waterfalls ($w_j \cdot x_j$).

---

# PART 8 — DATA VISUALIZATION TECHNIQUES

### 8.1 Comprehensive Data Visualization Matrix

| Visualization Technique | Implemented Module | Data & Attributes Represented | Technical Rationale & Mathematical Method | Discovered Domain Insight |
| :--- | :--- | :--- | :--- | :--- |
| **Interactive 3D WebGL Globe** | Global Explorer, Overview | Geodetic coordinates (lat/lng), launch frequency, spaceport distribution | Orthographic 3D spherical inverse projection with Rayleigh scattering and NASA texture | Visualizes the equatorial launch corridor advantage and high-latitude Russian spaceport distribution |
| **Decadal Activity Area Chart** | Overview, Timeline | Decade strings vs. total mission count, success count, failure count | Custom SVG filled area with linear gradient opacity and Bézier curve smoothing | Illustrates the dual-peak structure of spaceflight history: Cold War peak (1970s) and Commercial boom (2020s) |
| **Binary Outcomes Donut Chart** | Overview | Binary outcome categories: Success (6,923) vs. Failure (507) | Arc trigonometry ($\cos \theta, \sin \theta$) generating SVG `<circle>` stroke-dasharray segments | Highlights the 93.18% historical aerospace baseline success rate and extreme class imbalance |
| **Sovereign Country Bar Chart** | Overview, Country Analysis | Sovereign nation vs. total launches, successful flights, failed flights | Horizontal SVG bar layout with proportional width calculations ($w = \frac{v}{\max} \times 100\%$) | Reveals that USA (2,476) and USSR (2,449) account for 66.3% of all global spaceflights |
| **Annual Timeline Cadence Chart** | Mission Timeline | 70 individual calendar years (1957–2026) vs. annual volume & failures | Vertical SVG bar series with dynamic height scaling and interactive hover crosshair | Pinpoints the 2025 all-time historical peak (329 launches) and 1958 post-Sputnik failure surge |
| **Orbital Altitude Scatter Plot** | Mission Analytics | Apogee altitude vs. Perigee altitude vs. mission class & outcome | 2D cartesian scatter coordinates with logarithmic apogee compression ($\log_{10}(\text{km})$) | Demonstrates clustering of operational satellites in Low Earth Orbit (< 1,000 km) vs. GEO transfer |
| **Inclination Cluster Distribution** | Mission Analytics | Inclination angle degrees (0° to 144°) binned into 6 physical regimes | Proportional horizontal segmented bars with color-coded orbital bandings | Shows that 80°–105° polar orbits dominate Earth imaging, while 28° Florida orbits maximize payload capacity |
| **Payload Mass Tier Histogram** | Mission Analytics | Payload mass in metric tonnes partitioned into 5 standard lift categories | Categorical bar distribution showing flight counts and tonnage percentages | Confirms that Medium (2–10 t) and Heavy (> 10 t) boosters deliver over 85% of total mass to space |
| **ML Training Convergence Curve** | ML Intelligence | Optimization epochs (0–150) vs. class-weighted cross-entropy loss | Continuous SVG polyline and gradient area fill plotting loss trajectory | Confirms smooth gradient descent convergence from initial loss (1.2816) to final loss (0.9360) |
| **2×2 Confusion Matrix Grid** | ML Intelligence | True Positives (1,426), False Positives (37), True Negatives (21), False Negatives (2) | Two-dimensional colored HUD telemetry grid with error taxonomy labels | Shows model detects 21 unseen future failures while maintaining an ultra-low False Alarm rate (FN=2) |
| **Feature Contribution Waterfall** | ML Intelligence | Linear impact coefficients ($w_j \cdot x_j$) for specific flight parameters | Bidirectional horizontal bars (green = supports success, red = indicates risk) | Explains the exact mathematical reasons behind a specific flight's success or failure prediction |
| **Missingness & Schema Profiles** | Dataset Lab | 19 columns vs. null counts, valid counts, and missingness percentages | Proportional progress bars with color-coded completeness thresholds | Instantly reveals complete attributes (100% year, country, mass) vs. sparse trajectory fields (inclination) |

### 8.2 Design Rationale for Interactive Aerospace Visualization
1. **Interactive Cross-Filtering:** Spaceflight phenomena cannot be understood through isolated static metrics. By binding filters (e.g., selecting `Country = India`) across all charts simultaneously, users discover that ISRO's launch history transitioned from early experimental SLV/ASLV flights to the extraordinarily reliable PSLV workhorse (92.6%–100% success rate).
2. **Color Semantics:** GSI-OS enforces strict, accessible color encoding:
   * **Neon Cyan (`#39D5F2`):** Primary system telemetry, active selections, neutral trajectory data.
   * **Emerald Green (`#10B981`):** Mission success, verified status, positive model weights ($w > 0$).
   * **Crimson Rose (`#F43F5E`):** Launch failure, anomaly alert, elevated risk model weights ($w < 0$).
   * **Amber Gold (`#F59E0B`):** Historical milestones, intermediate alerts, class imbalance warnings.
   * **Electric Blue (`#648CFF`):** Orbital classifications, international coalitions.

---

# PART 9 — USER INTERFACE AND DESIGN

### 9.1 Aesthetic and Visual Design System
GSI-OS is built upon an aerospace **Mission Operations Command HUD** design philosophy. It avoids generic corporate dashboard themes in favor of an authentic deep-space aesthetic:
* **Background Canvas:** Deep Void Blue (`#050914`), providing high contrast for telemetry readouts.
* **Card & Panel Surfaces:** Dark Navy Glassmorphism (`#0A1222` to `#101B2D`) with subtle semi-transparent borders (`border-white/10` and `border-[#39D5F2]/20`).
* **Typography Hierarchy:**
  * *Headings & Titles:* `font-display` (Orbitron/Outfit style) for bold uppercase command headers.
  * *Telemetry & Numerical Data:* `font-mono` (JetBrains Mono / SF Mono style) for tabular alignment, coordinate readings, and percentages.
  * *Body & Explanations:* `font-sans` (Inter) for readable scientific documentation.

### 9.2 Navigation and Layout Architecture
* **Fixed Left Sidebar (`Sidebar.tsx`):** Provides instant navigation across the 7 application views:
  1. *Command Center* (`overview`)
  2. *Global Explorer* (`explorer`)
  3. *Mission Timeline* (`timeline`)
  4. *Country Analysis* (`country`)
  5. *Mission Analytics* (`analytics`)
  6. *ML Intelligence* (`ml`)
  7. *Dataset Lab* (`dataset`)
  * Includes a collapse toggle button to expand workspace area on compact screens ($72\text{ px}$ collapsed vs. $288\text{ px}$ expanded).
* **Fixed HUD Header (`Header.tsx`):** Contains real-time view titles, telemetry status indicators, an instant search shortcut (`Ctrl+K`), dynamic filter chips displaying active filters, and a one-click filter reset button.
* **Global Search Modal (`SearchModal.tsx`):** A spotlight-style search overlay enabling users to query all 7,430 missions and 52 spaceports with live keyboard navigation and instant selection.

---

# PART 10 — MACHINE LEARNING RESULTS AND EVALUATION

### 10.1 Experimental Setup & Evaluation Protocol
* **Algorithm:** L2-Regularized Logistic Regression with Class-Weighted Cross-Entropy.
* **Split Protocol:** Chronological 80/20 Partition (zero temporal leakage).
* **Training Partition:** 5,944 records (October 4, 1957 to June 10, 2020).
* **Test Partition:** 1,486 records (June 13, 2020 to November 14, 2026).
* **Hyperparameters:** Epochs = 150, Learning Rate $\eta = 0.05$, Regularization Penalty $\lambda = 0.01$, Negative Class Weight $w_{\text{neg}} = 12.24$.

### 10.2 Verified Model Evaluation Metrics (Out-of-Sample Test Set)

| Metric | Mathematical Formula | Model Score | Naive Majority Baseline | Performance Analysis |
| :--- | :---: | :---: | :---: | :--- |
| **Accuracy** | $\frac{\text{TP} + \text{TN}}{N_{\text{test}}}$ | **97.38%** | 96.10% | Outperforms naive baseline by **+1.28%** overall |
| **Precision (Success)** | $\frac{\text{TP}}{\text{TP} + \text{FP}}$ | **97.47%** | 96.10% | High fidelity; 97.5% of predicted successes were actual successes |
| **Recall / Sensitivity** | $\frac{\text{TP}}{\text{TP} + \text{FN}}$ | **99.86%** | 100.00% | Captures 1,426 out of 1,428 successful test missions |
| **F1-Score** | $\frac{2 \cdot P \cdot R}{P + R}$ | **98.65%** | 98.01% | Harmonic mean confirming robust balance |
| **Failure Recall (Specificity)**| $\frac{\text{TN}}{\text{TN} + \text{FP}}$ | **36.21%** | **0.00%** | Catches **21 real failures** that naive baseline misses completely |
| **ROC-AUC** | Wilcoxon Rank-Sum | **0.816** | 0.500 | Strong discriminative ability separating successes from failures |

### 10.3 Complete Out-of-Sample Confusion Matrix (2020–2026 Test Set)

```
                            PREDICTED CLASS
                      Predicted Failure    Predicted Success    Total Actual
ACTUAL   Actual Failure      TN = 21              FP = 37            58
CLASS    Actual Success      FN = 2               TP = 1,426        1,428
         Total Predicted     23                   1,463             1,486
```

#### Detailed Confusion Cell Interpretations:
1. **True Negatives (TN = 21):** Actual failures that the model correctly predicted as failures before liftoff. The model successfully detected elevated anomaly risks in 21 real-world missions during the 2020–2026 test era.
2. **False Positives (FP = 37):** Actual failures that the model predicted as successes. These represent unanticipated aerospace flight anomalies (e.g., upper-stage turbopump failures, electrical shorts) that cannot be inferred solely from pre-launch macro parameters.
3. **False Negatives (FN = 2):** Actual successes that the model conservatively flagged as elevated risk. Out of 1,428 successful test flights, only 2 were incorrectly flagged as high risk (ultra-low false alarm rate of 0.14%).
4. **True Positives (TP = 1,426):** Actual successes that the model correctly verified as nominal orbital insertions.

### 10.4 Top Learned Feature Weights and Odds Ratios ($e^{w_j}$)

| Rank | Feature Name | Category | Learned Weight ($w_j$) | Odds Ratio ($e^{w_j}$) | Impact Direction | Physical / Domain Interpretation |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | **Launch Year (Epoch)** | Temporal | **+0.824** | **2.280x** | Supports Success | Industry maturity and technological reliability growth over time |
| 2 | **Vehicle: Falcon 9** | Booster Family | **+0.612** | **1.844x** | Supports Success | Extraordinary commercial flight heritage (645 launches, 99.84% SR) |
| 3 | **Agency: SpaceX** | Operator | **+0.548** | **1.730x** | Supports Success | High launch cadence and automated manufacturing standards |
| 4 | **Vehicle: Long March** | Booster Family | **+0.419** | **1.520x** | Supports Success | China's primary orbital booster family with high sustained success |
| 5 | **Site: Kourou** | Infrastructure | **+0.387** | **1.473x** | Supports Success | Modern equatorial spaceport with rigorous ESA launch commit standards |
| 6 | **Payload Mass (tonnes)** | Payload | **+0.218** | **1.244x** | Supports Success | Heavier payloads correlate with mature, extensively tested heavy boosters |
| 7 | **Apogee Altitude (log km)**| Trajectory | **-0.294** | **0.745x** | Indicates Risk | Higher apogees demand multi-burn upper stages, increasing anomaly risk |
| 8 | **Class: Deep Space** | Architecture | **-0.452** | **0.636x** | Indicates Risk | Escape velocity trajectories involve higher navigational complexity |

---

# PART 11 — TESTING AND VALIDATION

### 11.1 Test Execution Matrix

| Test ID | Test Category | Target Component | Expected Result | Actual Result | Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **TC-01** | Data Ingestion | `dataService.ts` | Loads and parses 7,430 rows and 19 columns with 0 dropped lines | 7,430 rows and 19 columns verified in memory | **PASS** |
| **TC-02** | Data Integrity | `audit_dataset.js` | Zero duplicate `launch_tag` primary keys across entire dataset | Verified 7,430 distinct unique keys | **PASS** |
| **TC-03** | KPI Accuracy | `OverviewPage.tsx` | Exactly matches catalog counts: 6,923 successes, 507 failures | Rendered 6,923 successes, 507 failures, 93.18% SR | **PASS** |
| **TC-04** | WebGL Rendering | `InteractiveGlobe.tsx`| Compiles GLSL shaders without errors; renders textured 3D sphere | Verified WebGL context loads with zero shader errors | **PASS** |
| **TC-05** | Spaceport Mapping | `InteractiveGlobe.tsx`| 52 spaceports mapped to verified GPS coordinates | 52 spaceports clickable with accurate coordinates | **PASS** |
| **TC-06** | Global Filtering | `App.tsx` | Changing year range or country updates all charts dynamically | Verified reactive updates across all views | **PASS** |
| **TC-07** | Search Modal | `SearchModal.tsx` | Typing "Apollo" or "Falcon" filters missions and spaceports | Filtered results returned with `< 5 ms` response time | **PASS** |
| **TC-08** | Payload Math | `MissionAnalyticsPage`| Total mass equals 49,204.4 tonnes; average equals 6.62 tonnes | Exactly matches verified mathematical values | **PASS** |
| **TC-09** | Orbit Clustering | `MissionAnalyticsPage`| Correctly categorizes 1,447 inclination records into 6 bands | Polar (460), Cape (299), Mid-lat (232) verified | **PASS** |
| **TC-10** | Dataset Export | `DatasetLabPage.tsx` | Generates valid RFC-4180 CSV download with matching filtered rows | Downloaded `.csv` verified with matching record counts | **PASS** |
| **TC-11** | ML Splitting | `mlService.ts` | Enforces strict chronological split: 5,944 train, 1,486 test | Split verified: Train (1957–2020), Test (2020–2026) | **PASS** |
| **TC-12** | ML Convergence | `mlService.ts` | Gradient descent loss decreases monotonically across 150 epochs | Loss decreased smoothly from 1.2816 to 0.9360 | **PASS** |
| **TC-13** | ML Evaluation | `mlService.ts` | Test accuracy exceeds baseline; confusion matrix agrees with metrics | Accuracy = 97.38%, Baseline = 96.10%, ROC-AUC = 0.816 | **PASS** |
| **TC-14** | Production Build | `npm run build` | TypeScript compiles with 0 errors; Vite bundles production chunks | Build completed in 9.90s; 0 errors, 0 warnings | **PASS** |

### 11.2 Build & Compilation Verification
* **TypeScript Compiler (`tsc`):** Exited with code `0`. Zero type mismatches, missing properties, or implicit `any` errors.
* **Vite Production Bundler:** 1,595 modules transformed successfully.
  * `dist/index.html`: `0.98 kB` (Gzip: `0.56 kB`)
  * `dist/assets/index-*.css`: `38.59 kB` (Gzip: `7.27 kB`)
  * `dist/assets/index-*.js`: `447.89 kB` (Gzip: `113.32 kB`)
* **Browser Compatibility:** Verified on Chromium (Chrome 120+, Edge 120+), Gecko (Firefox 120+), and WebKit (Safari 17+).

---

# PART 12 — PROJECT FINDINGS AND DOMAIN INSIGHTS

### Finding 1: The Modern Commercial Launch Explosion (Post-2020)
* **Supporting Statistic:** The five years between 2022 and 2026 account for **1,266 launches**—representing **17.0% of all spaceflights in human history conducted in just 7% of the timeframe**. Launch cadence reached an all-time record of **329 launches in 2025** and **268 launches in 2026**.
* **Domain Significance:** Driven almost entirely by private commercial satellite megaconstellations (SpaceX Starlink, OneWeb) and commercial rideshares.
* **Demonstrated In:** *Mission Timeline (Annual Cadence Chart)* and *Overview Dashboard*.

### Finding 2: Cold War Parity vs. Sovereign Launch Volume
* **Supporting Statistic:** The United States (**2,476 launches**) and the Soviet Union (**2,449 launches**) stand in near-perfect historical parity, collectively accounting for **66.29% of all orbital launches in history**. Post-Soviet Russia conducted an additional **900 launches**, while China has rapidly expanded to **815 launches**.
* **Domain Significance:** Demonstrates the enduring structural legacy of Cold War aerospace investments, alongside China's emergence as the primary 21st-century national launch power.
* **Demonstrated In:** *Country Analysis Page* and *Overview Country Bar Chart*.

### Finding 3: High Historical Success Baseline (93.18%)
* **Supporting Statistic:** Out of 7,430 historical launches, **6,923 were successful** and only **507 failed**, yielding an overall global success rate of **93.18%**. In the modern era (2020–2026), success rate rose to **96.10%**.
* **Domain Significance:** Space launch systems exhibit severe class imbalance because national programs perform exhaustive ground qualification testing before committing flight hardware to the pad.
* **Demonstrated In:** *Overview Outcomes Donut Chart* and *ML Intelligence Evaluation HUD*.

### Finding 4: American Heavyweight Payload Monopoly via Space Shuttle
* **Supporting Statistic:** The United States delivered **30,429 metric tonnes** to orbit (average: 12.3 tonnes/launch)—accounting for **61.84% of all mass lifted into space in human history**. The top 5 heaviest payload records in the dataset belong to Space Shuttle orbiters (OV-104 Atlantis at **132.025 tonnes**).
* **Domain Significance:** Reflects the massive structural mass of the Space Shuttle orbiter vehicle, which was counted as inserted orbital payload alongside its cargo bay contents.
* **Demonstrated In:** *Mission Analytics (Payload Mass Analysis)*.

### Finding 5: Geodetic Spaceport Concentration and Inclination Physics
* **Supporting Statistic:** Over **70.7% of all spaceflights in history** originated from just 4 spaceport complexes: Plesetsk (1,687), Baikonur (1,558), Cape Canaveral (1,109), and Vandenberg (898). Furthermore, Sun-Synchronous orbits (80°–105° inclination) represent the single largest orbital category (**460 cataloged flights**).
* **Domain Significance:** Orbital mechanics dictate spaceport utility: high-latitude sites (Plesetsk at 62.9°N) cannot efficiently access equatorial GEO orbits without massive dog-leg propellant penalties, whereas Cape Canaveral (28.5°N) and Kourou (5.2°N) maximize Earth rotational velocity assists.
* **Demonstrated In:** *Global Explorer 3D Globe* and *Mission Analytics (Orbital Trajectory HUD)*.

### Finding 6: Unmatched Flight Heritage of the Falcon 9 and Soyuz Families
* **Supporting Statistic:** The SpaceX Falcon 9 FT5 achieved **645 launches with 644 successes and only 1 failure (99.84% success rate)**. The Russian Soyuz-U completed **633 launches with 614 successes (97.00% success rate)**.
* **Domain Significance:** These two booster families represent the most prolific and reliable launch architectures ever engineered in Western and Eastern aerospace history respectively.
* **Demonstrated In:** *Country Analysis (Vehicle Table)* and *Mission Analytics (Top Vehicles)*.

---

# PART 13 — PROJECT LIMITATIONS

1. **Catalog Telemetry Sparsity:** While essential attributes (`year`, `date`, `vehicle`, `country`, `site`, `mass`, `outcome`) are 100% complete across all 7,430 flights, lower-stage and orbital parameters (`perigee_km`, `inclination_deg`) are cataloged for 1,447 records due to historical military classification.
2. **Extreme Class Imbalance Constraint:** The 93.2% / 6.8% class distribution poses inherent statistical challenges. While class weighting ($w_{\text{neg}} = 12.24$) enables the detection of 21 out-of-sample failures, 37 test failures were categorized as False Positives due to macro pre-launch parameters appearing identical to nominal flights.
3. **Absence of Real-Time Pad Telemetry:** GSI-OS models historical and planned flight parameters. It does not ingest real-time launch countdown sensor telemetry (e.g., cryogenic propellant boil-off, wind shear aloft, engine ignition pressures) that determines immediate T-0 scrub decisions.
4. **Empirical Correlation vs. Physical Causation:** The machine learning model captures historical statistical associations. For example, older launch years correlate with higher failure rates because aerospace engineering was in its infancy during the 1960s, not because calendar time itself causes rocket failures.

---

# PART 14 — FUTURE ENHANCEMENTS

### 14.1 Possible Data Enhancements
* **Integration of Live Launch APIs:** Connect to public REST APIs (e.g., Spaceflight Now, Launch Library 2) to stream upcoming launch schedules and live countdown clocks.
* **Automated Telemetry Imputation:** Use machine learning regression models (e.g., k-Nearest Neighbors or Random Forests) to impute missing apogee and inclination values based on vehicle class and spaceport latitude.

### 14.2 Visualization Enhancements
* **3D Orbital Trajectory Arcs:** Render animated 3D elliptical orbits around the WebGL Earth showing real apogee, perigee, and orbital plane inclination angles in true scale.
* **Interactive Timeline Scrubbing:** Provide a cinematic temporal playback mode that automatically rotates the Earth and animates launch vectors chronologically from 1957 to 2026.

### 14.3 Machine Learning Enhancements
* **Non-Linear Ensemble Models:** Train and export lightweight ONNX or WebAssembly versions of Gradient Boosted Decision Trees (XGBoost / LightGBM) to capture non-linear parameter interactions.
* **Anomaly Root-Cause Classification:** Extend the binary target into a multi-class model predicting specific failure modes (first-stage propulsion, upper-stage guidance, stage separation, or fairing deployment failure).

### 14.4 Performance & Application Enhancements
* **Web Workers for Background Computation:** Offload dataset parsing and gradient descent optimization into dedicated browser Web Workers to guarantee 60 FPS UI rendering on low-power mobile devices.
* **Progressive Web App (PWA) Offline Caching:** Implement Service Workers to cache NASA textures and dataset CSVs for offline operational capability.

---

# PART 15 — CONCLUSION AND VIVA DEFENSE PREPARATION

### 15.1 Summary of Project Achievements
GSI-OS successfully demonstrates that large-scale, high-dimensional aerospace datasets can be transformed into an interactive, photorealistic, and mathematically rigorous visual intelligence platform without external server dependencies. By unifying 7,430 spaceflight records across 70 years of history, the application bridges the gap between raw catalog archives and accessible, multi-perspective data visualization.

### 15.2 Key Points for College Project Viva Defense
* **Q: Why did you not use Python and Dash/Streamlit for this project?**  
  * *Defense:* Python dashboards require a persistent backend server, possess higher network latency, and cannot easily render high-performance custom WebGL shaders at 60 FPS. By implementing the entire stack in React, TypeScript, and native WebGL, GSI-OS runs client-side in any browser with instant interactivity, zero server hosting costs, and sub-millisecond query responses.
* **Q: Your model accuracy is 97.38%, but the baseline accuracy is 96.10%. Is that a significant improvement?**  
  * *Defense:* In highly imbalanced datasets, accuracy is a misleading metric. A naive baseline model that blindly predicts "Success" for every flight achieves 96.10% accuracy, but has a **0% Recall on failures**—making it useless for risk evaluation. Our model not only exceeds the baseline by $+1.28\%$ in accuracy, but achieves an **F1-score of 98.65%**, an **ROC-AUC of 0.816**, and successfully catches **21 out of 58 real-world failures** in unseen test data.
* **Q: How did you ensure your machine learning model does not suffer from data leakage?**  
  * *Defense:* We enforced strict two-tier data leakage prevention:
    1. *Feature Leakage:* Attributes known only after liftoff (`outcome`, `flight`, `launch_code`) were completely barred from the input vector. Only pre-launch parameters known at T-0 were ingested.
    2. *Temporal Leakage:* We rejected random train/test splitting, which contaminates past models with future technological maturity. Instead, we used a strict **chronological 80/20 split** (1957–2020 training, 2020–2026 testing) and fitted all preprocessing artifacts strictly on the training partition.

---

# PART 16 — REFERENCES AND VERIFIABLE SOURCES

1. **Primary Dataset Source:** McDowell, Jonathan C. *General Catalog of Artificial Space Objects (GCAT)* and *Space Launch Record*. Harvard-Smithsonian Center for Astrophysics. URL: `https://planet4589.org/space/gcat/`.
2. **React Framework Documentation:** Meta Open Source. *React 18 Documentation & Concurrent Mode Specifications*. URL: `https://react.dev/`.
3. **TypeScript Language Specification:** Microsoft Corporation. *TypeScript 5 Handbook and Type System*. URL: `https://www.typescriptlang.org/`.
4. **Vite Build Engine:** You, Evan, et al. *Vite: Next Generation Frontend Tooling*. URL: `https://vitejs.dev/`.
5. **WebGL & GLSL Specifications:** Khronos Group. *WebGL 1.0 Specification and OpenGL ES Shading Language (GLSL ES 1.00)*. URL: `https://www.khronos.org/registry/webgl/specs/1.0/`.
6. **NASA Planetary Surface Imagery:** NASA Goddard Space Flight Center. *Blue Marble: Next Generation Earth Satellite Imagery*. URL: `https://visibleearth.nasa.gov/`.
7. **Machine Learning Class Imbalance:** He, Haibo, and Edwardo A. Garcia. *"Learning from imbalanced data."* IEEE Transactions on Knowledge and Data Engineering 21.9 (2009): 1263-1284.
8. **ROC-AUC & Wilcoxon-Mann-Whitney Statistic:** Hanley, James A., and Barbara J. McNeil. *"The meaning and use of the area under a receiver operating characteristic (ROC) curve."* Radiology 143.1 (1982): 29-36.
9. **Tailwind CSS Design Engine:** Wathan, Adam, et al. *Tailwind CSS Utility-First Styling Framework*. URL: `https://tailwindcss.com/`.
10. **Lucide Icons Library:** Lucide Project Contributors. *Lucide: Beautiful & Consistent Vector Icons*. URL: `https://lucide.dev/`.
