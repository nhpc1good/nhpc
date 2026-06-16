# SK Style Main System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the static prototype into a PDF-draft-based heat pipeline management system main screen with Namyangju organization identity retained and a modern SK-style energy control-room visual direction.

**Architecture:** Keep the dependency-free static web app. Store menu, KPI, inspection, excavation, sensor, and facility detail sample data in `src/data.js`; render all screens with vanilla JavaScript in `src/app.js`; replace the visual system in `src/styles.css`. Preserve direct `file://` opening through `index.html`.

**Tech Stack:** HTML, CSS, vanilla JavaScript, SVG, static file execution.

---

### Task 1: Data Model Update

**Files:**
- Modify: `src/data.js`

- [ ] Replace existing sample data with PDF-draft menu items:
  `시설물 정보`, `현장점검`, `굴착시스템`, `위치도`, `DATA입력`, `도면편집`, `준공도서`, `로그인·아웃`.
- [ ] Add main facility KPIs: 배관연장, 공급 세대수, 밸브, TP, WLU, CP.
- [ ] Add main dashboard lists for 주요 현장점검, 굴착시스템 금일접수, 감지 센서 이상 구간.
- [ ] Keep map and facility sample data for the `위치도` screen.

### Task 2: App Rendering Update

**Files:**
- Modify: `src/app.js`

- [ ] Render a branded header with system title, Namyangju logo text area, and user display.
- [ ] Render the PDF-based main dashboard under `시설물 정보`.
- [ ] Render each KPI card as selectable; selecting it shows a matching facility detail workspace.
- [ ] Render `위치도` as the existing map/facility monitoring workspace.
- [ ] Render simple draft screens for 현장점검, 굴착시스템, DATA입력, 도면편집, 준공도서, 로그인·아웃.
- [ ] Preserve keyboard/click selection, no import/export/fetch, and UTF-8 Korean strings.

### Task 3: Visual Style Update

**Files:**
- Modify: `src/styles.css`

- [ ] Replace the previous blue-heavy style with a white/light-gray industrial control-room UI.
- [ ] Use SK-inspired accents: orange, red, green, deep navy.
- [ ] Keep cards at 8px radius or less.
- [ ] Avoid nested cards and decorative orb backgrounds.
- [ ] Ensure text fits fixed dashboard panels.

### Task 4: Documentation And Verification

**Files:**
- Modify: `README.md`

- [ ] Update README to mention the PDF-draft-based main system.
- [ ] Run JavaScript syntax checks for `src/app.js` and `src/data.js`.
- [ ] Run a render harness that verifies menus, main KPIs, main panels, map screen, and draft screens.
- [ ] Scan for `import`, `export`, `fetch(`, `TODO`, and `TBD`.
