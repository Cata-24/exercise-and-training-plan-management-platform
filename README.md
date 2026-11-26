# Exercise & Training Plan Management Platform

A web application built with React and Material UI designed for fitness and health professionals to construct, schedule, and export structured physical training plans and multi-phase workout programs.

---

## Overview

Developed as an integrated project during an internship at Wisify Tech Solutions, this platform provides fitness instructors, physical therapists, and personal trainers with a centralized tool to design personalized workout programs. It allows professionals to build progressive multi-phase training routines, configure detailed set-and-rep parameters, schedule weekly workouts for specific clients, and generate printable, publication-quality PDF documents directly from the browser.

---

## Data Model & Domain Architecture

The application is structured around a domain model that supports both static workouts and progressive, multi-phase regimens with set-level granularity.

![Domain Model UML Class Diagram](docs/screenshots/domain-model-uml.png)
*UML Class Diagram illustrating core domain entities, cardinalities, enumerations, and validation constraints.*

### Core Entities & Relationships

- **Plan**: Serves as the high-level container linking a `professional`, a `client`, and an institutional `entity` to one or more `Training` programs.
- **Training**: Represents a targeted training program characterized by a name, description, training location (`place`), goal, total duration in weeks (`trainingDurationWeeks >= 1`), and scheduled start date. A training contains one or more `Phase` instances.
- **Phase**: Represents an individual stage within a training program (e.g., Foundation, Progressive Overload, Peak Performance).
  - *Single-Phase (Fixed) Plan*: Contains exactly one phase where `phaseDurationWeeks = trainingDurationWeeks`.
  - *Multi-Phase (Progressive) Plan*: Divides the program into sequential phases where each `phaseDurationWeeks <= trainingDurationWeeks` and total phase duration equals the plan duration. Each phase enforces a weekly training frequency (`1 <= weeklyFrequency <= 7`) and estimated session execution time.
- **Exercise**: Represents a physical movement classified by `exerciseType` (`cardiovascular`, `strength`, `flexibility`, `balance`) and target anatomical region `bodyPart` (`chest`, `back`, `legs`, `shoulders`, `arms`, `core`, `glutes`, `fullBody`), along with equipment specifications and movement descriptions.
- **ExerciseSet**: Defines volume and load for each set within an exercise:
  - Repetition bounds: `nRepsMin > 0` and `nRepsMax > 0` with mandatory `nRepsMin <= nRepsMax`.
  - Prescribed load: optional target weight in kilograms.
  - Recovery interval: `restTime >= 0` (default 90 seconds).

---

## User Interface & Visual Walkthrough

### 1. Training Plan Catalog & Inspection

The catalog serves as the central hub for discovering and managing training plans. Each card displays key program metrics, including total weeks, target disciplines, and exercise counts.

![Training Plans Catalog](docs/screenshots/03-catalog-overview.png)
*Main catalog view displaying existing training plans and the plan selection drawer.*

Instructors can open any plan in an inspection modal to audit its structure, phase durations, weekly frequencies, execution times, and session totals.

![Plan Detail Modal](docs/screenshots/plan-detail-modal.png)
*Plan inspection modal detailing phase breakdowns, duration, location, and total calculated sessions.*

---

### 2. Multi-Criteria Search & Filtering

The search bar leverages a custom text normalization pipeline, word stemming, and Levenshtein distance calculations to enable fuzzy search across plan titles and descriptions.

![Catalog Search and Filters](docs/screenshots/01-catalog-filters.png)
*Search and filter panel with discipline chips, ascending/descending sorting, and numeric range inputs.*

---

### 3. Multi-Plan Staging & Selection

Trainers can stage one or multiple plans simultaneously into a persistent sidebar drawer before assigning them to a client.

![Selected Plans Drawer](docs/screenshots/02-catalog-selected-plans.png)
*Staging drawer displaying selected programs ready to be advanced to client scheduling.*

---

### 4. Training Plan Builder

The plan builder supports two structural configurations:

- **Fixed Plans**: Maintains constant exercise volume, execution duration, and weekly frequency throughout the entire plan period.
- **Progressive Plans**: Divides the program into customizable training phases with independent frequencies, durations, and session lengths.

![Create Fixed Training Plan](docs/screenshots/04-create-plan-fixed.png)
*Authoring a Fixed Plan with location, duration, frequency, and estimated session execution time.*

![Create Progressive Training Plan](docs/screenshots/05-create-plan-progressive.png)
*Authoring a Progressive Plan with dynamic phase addition and parameter configuration.*

---

### 5. Exercise Library & Phase Assignment

The exercise directory catalogs exercises with muscle group targets and equipment requirements. Individual exercises can be inspected or assigned directly to specific phases of a plan.

![Exercise Library Overview](docs/screenshots/07-exercise-library.png)
*Exercise library view with muscle group badges and phase assignment controls.*

![Exercise Library Filters](docs/screenshots/06-exercise-library-filters.png)
*Filter controls for exercise types and anatomical muscle targets.*

![Exercise Detail Modal](docs/screenshots/exercise-detail-modal.png)
*Exercise detail modal displaying discipline, anatomical target, equipment, and movement instructions.*

When authoring a progressive training plan, exercises can be assigned directly to specific phases (e.g., Foundation, Progressive Overload, Peak Performance) via phase-aware dropdowns.

![Phase-Aware Exercise Assignment Empty](docs/screenshots/exercise-assignment-phases-empty.png)
*Progressive phase drawer awaiting exercise allocation across distinct phases.*

![Phase-Aware Exercise Assignment Populated](docs/screenshots/exercise-assignment-phases-populated.png)
*Progressive phase drawer with exercises assigned to their respective training phases.*

---

### 6. Exercise Authoring & Editing

Instructors can create custom exercises or modify existing library entries with target body parts, required equipment, discipline classifications, and detailed execution instructions.

![Create Exercise](docs/screenshots/09-create-exercise.png)
*Create exercise form featuring radio selectors for anatomical targets and equipment specifications.*

![Edit Exercise](docs/screenshots/10-edit-exercise.png)
*Edit exercise interface displaying pre-filled attributes for quick modifications.*

---

### 7. Set & Rep Programming Engine

Once exercises are selected, instructors configure prescribed volume, repetition ranges, target loads, and rest intervals per set.

![Set Configuration Progressive](docs/screenshots/sets-configuration-progressive.png)
<br>
*Set configuration interface for a progressive multi-phase plan (`/Sets`).*

![Set Configuration Standard](docs/screenshots/sets-configuration-standard.png)
<br>
*Set configuration interface for a standard fixed-duration plan (`/Sets`).*

---

### 8. Sets Overview & Inline Parameter Editor

The Sets Overview view provides a consolidated breakdown of all configured exercises and sets, allowing trainers to perform inline edits, modify repetition ranges, adjust weights, and update rest times before confirming the plan.

![Sets Overview with Inline Editor](docs/screenshots/sets-overview-inline-edit.png)
<br>
*Sets Overview view featuring inline editing, rep range validation, and set removal controls (`/SetsOverview`).*

![Sets Overview Full View](docs/screenshots/sets-overview-full.png)
<br>
*Complete Sets Overview page displaying all phase-grouped exercises and series.*

---

### 9. Client Scheduling & Assignment

The final configuration step assigns the selected plans to a client, defines program start dates, specifies weekly training days, and attaches coaching notes.

![Client Scheduling Matrix](docs/screenshots/client-scheduling-matrix.png)
<br>
*Client assignment interface with day-of-the-week schedule matrix enforcing weekly frequency constraints (`/Final`).*

---

## Technologies Used

### Frontend & Core Libraries
- **React 19**: Core UI framework utilizing functional components, custom hooks, and local state synchronizations.
- **Vite 7**: Modern frontend build tool and development server with Hot Module Replacement (HMR).
- **React Router DOM 7**: Declarative client-side routing, history navigation, and location state passing between workflow steps.

### UI Components & Styling
- **Material UI (MUI v9)**: Primary component library providing cards, dialogs, form controls, chips, navigation elements, and layout containers.
- **Emotion (`@emotion/react`, `@emotion/styled`)**: CSS-in-JS theming engine powering custom palettes, elevation shadows, and gradients.
- **Bootstrap 5 & React-Bootstrap**: Utility classes and supplemental responsive grid styling.
- **MUI Date Pickers & Day.js**: Formatted calendar inputs and localized date handling.
- **React-Select**: Filterable select dropdowns.
- **Framer Motion**: Smooth interface transitions and UI animation hooks.

### Document Generation
- **jsPDF & html2canvas**: Client-side document compilation pipeline converting styled DOM layouts into standardized A4 multi-page PDF documents.

### Code Quality & Tooling
- **ESLint 9**: Flat configuration linting engine with rules for React Hooks and React Refresh.

---

## Implemented Features

### 1. Training Plan Catalog & Exploration
- **Responsive Plan Grid**: Visual listing of pre-configured and newly authored training programs with duration, frequency, and exercise count metadata.
- **Fuzzy Search Algorithm**: Search engine incorporating custom text normalization (diacritic stripping), word stemming, and Levenshtein distance calculations to handle misspellings and partial word matches.
- **Multi-Factor Filtering**:
  - Exercise type filters (cardio, strength, flexibility, balance).
  - Target creation date range (from / to).
  - Program duration range in weeks.
  - Number of exercises range.
- **Sorting Modes**: Sort catalog items by creation date, duration, or exercise count in ascending or descending order.
- **Plan Inspection Modal**: Detailed preview showing total calculated sessions, execution times, phase breakdowns, and associated exercises.
- **Selection Drawer**: Persistent side tray allowing trainers to stage one or multiple plans simultaneously before assigning them to a client.

### 2. Training Plan Builder (Create & Edit)
- **Flexible Plan Architecture**: Supports both standard single-phase plans and progressive multi-phase routines (e.g., Foundation, Overload, Deload).
- **Phase Parameterization**: Define custom phase names, descriptions, weekly frequencies, duration in weeks, and estimated session execution times.
- **Real-Time Validation Engine**:
  - Enforces mandatory fields (name, duration, frequency).
  - Validates that the sum of individual phase durations does not exceed the overall plan duration.
  - Enforces positive numerical boundaries for session durations and frequencies.
- **Full Edit Capabilities**: Update existing plans, append or delete phases, and modify plan metadata.

### 3. Exercise Library & Exercise Management
- **Exercise Directory**: Curated database of exercises indexed by target muscle group (chest, back, legs, arms, shoulders, core, glutes, full body), equipment requirements, and exercise discipline.
- **Phase-Aware Exercise Assignment**: Ability to assign exercises directly to a standard plan or to specific phases within a progressive program.
- **Custom Exercise Creation**: Dedicated modal and full-page wizard to register new custom exercises with type classifications and execution guides.
- **Exercise Editing**: Update existing exercise details with automatic propagation across the application state.

### 4. Set & Rep Programming Engine
- **Volume & Intensity Configuration**: Configure each exercise with custom set counts, minimum and maximum rep targets (reps range), target weight, and rest time (seconds).
- **Dynamic Set Operations**: Add, clone, or delete sets per exercise with instant recalculation.
- **Constraint Validation**: Guarantees valid rep ranges (ensuring minimum reps do not exceed maximum reps) and auto-assigns fallback rest periods.
- **Sets Overview & Inline Revision**: A review view permitting inline parameter adjustments, set deletions, and phase verification before finalizing the plan.

### 5. Client Scheduling & Assignment
- **Client Association**: Assign workout plans to existing clients from a preconfigured database or enter new client profiles via autocomplete inputs.
- **Weekly Schedule Matrix**: Interactive day-of-the-week selector with frequency enforcement, validating that the chosen training days strictly match the weekly frequency configured for each phase.
- **Start Date & Coach Notes**: Set starting dates and attach tailored recommendations or safety guidelines for each training block.

### 6. Client-Side PDF Generation
- **Automated Document Layout**: Multi-page A4 document builder with automatic page breaks, print-safe margins, and brand styling.
- **Structured Sections**:
  - Professional cover sheet with plan title, client name, creation timestamp, and summary statistics.
  - Program calendar with selected weekly training days and schedule details.
  - Phase-by-phase workout tables with target muscle groups, required equipment, and instructions.
  - Clean set-by-set checklist tables detailing rep ranges, prescribed load, and rest periods.
  - Trainer notes section for client-specific coaching advice.

---

## Workflow Architecture

The application guides the practitioner through a sequential flow:

```
+-------------------------------------------------------------+
|                     Training Plan Catalog                   |
|       Search, filter, or initiate new plan construction     |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                      Plan Information                       |
|       Define plan name, duration, and optional phases       |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                     Exercise Selection                      |
|       Select or create exercises for each plan phase        |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                  Set & Rep Programming                      |
|       Configure rep ranges, weight, and rest intervals      |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                        Sets Overview                        |
|       Review exercise parameters and perform inline edits   |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                 Client Assignment & PDF Export              |
|   Assign client, set weekly days, and generate PDF report   |
+-------------------------------------------------------------+
```

---

## Project Structure

```
├── docs/                   # Documentation and project assets
│   └── screenshots/        # Application interface screenshots and diagrams
├── public/                 # Static public assets
├── src/
│   ├── assets/             # SVG icons and visual assets
│   ├── components/         # Reusable UI components
│   │   ├── Exercise.jsx               # Exercise modal dialog
│   │   ├── ExerciseCard.jsx           # Exercise presentation card
│   │   ├── ExerciseSet.jsx            # Set configuration input card
│   │   ├── PhaseCard.jsx              # Phase summary card
│   │   ├── PhaseCardFinal.jsx         # Phase scheduler card
│   │   ├── Search.jsx                 # Search bar component
│   │   ├── SetCard.jsx                # Individual set row component
│   │   ├── TrainingCard.jsx           # Catalog training plan card
│   │   ├── TrainingCardFinal.jsx      # Final assignment plan card
│   │   ├── TrainingCardSelector.jsx   # Sidebar selected plan item
│   │   ├── TrainingPlan.jsx           # Training plan inspection modal
│   │   └── TrainingPlanSelector.jsx   # Training plan selector
│   ├── utils/
│   │   └── pdfGenerator.js            # Client-side PDF generation pipeline
│   ├── App.css             # Global component styles
│   ├── App.jsx             # Main dashboard & catalog view
│   ├── constants.js        # Seed training plans, exercises, and clients
│   ├── CreateNew.jsx       # Plan builder form
│   ├── CreateNewExercise.jsx # Exercise creation view
│   ├── EditExercise.jsx    # Exercise modification view
│   ├── EditTraining.jsx    # Plan modification view
│   ├── Exercises.jsx       # Exercise catalog and assignment view
│   ├── Final.jsx           # Client scheduling & PDF export view
│   ├── index.css           # Base styles and font configurations
│   ├── main.jsx            # Application entry point and route setup
│   ├── Sets.jsx            # Set configuration view
│   ├── SetsOverview.jsx    # Sets overview and inline editor view
│   └── theme.js            # Material UI theme configuration
├── index.html              # HTML template
├── package.json            # Project dependencies and npm scripts
├── vite.config.js          # Vite configuration
└── eslint.config.js        # ESLint flat config
```

---

## Getting Started

### Prerequisites

Ensure you have Node.js and npm installed on your system:
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### Installation

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/Cata-24/exercise-monitorizing-app.git
   cd exercise-monitorizing-app
   ```

2. Install the required dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the Vite local development server:
```bash
npm run dev
```

Once started, open your browser and navigate to:
```
http://localhost:5173
```

### Building for Production

Compile and bundle the application for production deployment:
```bash
npm run build
```

The compiled assets will be placed in the `dist/` directory.

To test the production build locally:
```bash
npm run preview
```

### Code Quality

Run ESLint to check for code quality and syntax issues:
```bash
npm run lint
```

---

## License

This project was developed for educational and portfolio demonstration purposes as part of an academic and internship capstone project.
