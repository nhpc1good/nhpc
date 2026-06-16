# Heat Pipeline Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first browser-based prototype of the heat pipeline monitoring dashboard with top navigation, status cards, a three-column map workspace, sample pipeline data, marker selection, and simple preparation screens for the other top menu items.

**Architecture:** Use a dependency-free static web app so the prototype can run by opening `index.html`. Keep sample data in one JavaScript module, rendering logic in one app module, and styling in one CSS file. The center map is an SVG-based operational map for the first prototype, designed so real GIS/map rendering can replace it later without changing the surrounding dashboard layout.

**Tech Stack:** HTML, CSS, vanilla JavaScript, SVG, browser `file://` execution.

---

## File Structure

- Create `index.html`: App shell and script/style loading.
- Create `src/data.js`: Sample pipeline sections, facilities, alerts, inspections, summary metrics, and menu definitions.
- Create `src/app.js`: State, rendering, filtering, map marker selection, and menu switching.
- Create `src/styles.css`: Dashboard layout, top navigation, status cards, panels, SVG map, and responsive behavior.
- Create `README.md`: How to open the prototype and what the first version contains.

---

### Task 1: Create The Static App Shell

**Files:**
- Create: `index.html`
- Create: `src/styles.css`
- Create: `src/app.js`

- [ ] **Step 1: Create `index.html`**

Create `index.html` with this content:

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>열수송관 감시시스템</title>
    <link rel="stylesheet" href="src/styles.css">
  </head>
  <body>
    <div id="app" class="app-shell" aria-live="polite"></div>
    <script type="module" src="src/app.js"></script>
  </body>
</html>
```

- [ ] **Step 2: Create the initial stylesheet**

Create `src/styles.css` with this content:

```css
:root {
  --bg: #eef2f5;
  --surface: #ffffff;
  --surface-soft: #f7f9fb;
  --line: #d8e0e7;
  --text: #17202a;
  --muted: #65717f;
  --brand: #125c7c;
  --brand-strong: #0a415c;
  --normal: #16845b;
  --caution: #b98500;
  --risk: #c43d3d;
  --unknown: #7a8490;
  --shadow: 0 10px 28px rgba(18, 35, 48, 0.12);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 1180px;
  background: var(--bg);
  color: var(--text);
  font-family: "Malgun Gothic", "Segoe UI", Arial, sans-serif;
}

button,
input {
  font: inherit;
}

.app-shell {
  min-height: 100vh;
}
```

- [ ] **Step 3: Create the first JavaScript render**

Create `src/app.js` with this content:

```js
const app = document.querySelector("#app");

app.innerHTML = `
  <main class="boot-screen">
    <h1>열수송관 감시시스템</h1>
    <p>관제 지도 대시보드 시제품을 준비하고 있습니다.</p>
  </main>
`;
```

- [ ] **Step 4: Open the app manually**

Open `C:\Users\user\Documents\열수송관 감시시스템\index.html` in a browser.

Expected: A simple page displays the Korean title "열수송관 감시시스템" and preparation text.

- [ ] **Step 5: Commit**

Run:

```bash
git add index.html src/styles.css src/app.js
git commit -m "feat: add static dashboard shell"
```

Expected: A commit records the initial static app shell. If `git` is unavailable, record that verification in the final handoff and continue without a commit.

---

### Task 2: Add Sample Operational Data

**Files:**
- Create: `src/data.js`
- Modify: `src/app.js`

- [ ] **Step 1: Create `src/data.js`**

Create `src/data.js` with this content:

```js
export const menuItems = [
  { id: "monitoring", label: "열수송관 감시시스템" },
  { id: "excavation", label: "굴착시스템 연동" },
  { id: "inspection", label: "현장점검" },
  { id: "drawing", label: "도면편집" },
  { id: "login", label: "로그인" }
];

export const statusLabels = {
  normal: "정상",
  caution: "주의",
  risk: "위험",
  unknown: "미점검"
};

export const summaryMetrics = [
  { id: "overall", label: "전체 상태", value: "주의", status: "caution" },
  { id: "unresolved", label: "미조치 알람", value: "3건", status: "risk" },
  { id: "inspectionRate", label: "오늘 점검률", value: "78%", status: "caution" },
  { id: "riskSections", label: "위험 구간 수", value: "1개", status: "risk" }
];

export const pipelineSections = [
  {
    id: "S-101",
    name: "중앙공원-열원센터",
    status: "normal",
    riskLevel: "낮음",
    path: "120,360 230,325 340,300 455,255"
  },
  {
    id: "S-102",
    name: "열원센터-업무지구",
    status: "caution",
    riskLevel: "중간",
    path: "455,255 565,235 675,250 780,210"
  },
  {
    id: "S-103",
    name: "업무지구-주거단지",
    status: "risk",
    riskLevel: "높음",
    path: "565,235 595,330 660,420 760,500"
  },
  {
    id: "S-104",
    name: "중앙공원-병원지구",
    status: "unknown",
    riskLevel: "확인 필요",
    path: "230,325 260,430 350,520 470,560"
  }
];

export const facilities = [
  {
    id: "F-201",
    sectionId: "S-101",
    name: "중앙공원 밸브실",
    type: "밸브",
    status: "normal",
    x: 230,
    y: 325,
    address: "중앙공원 북측",
    lastInspection: "2026-06-16 09:20",
    recentAlarm: "없음",
    actionStatus: "조치 불필요"
  },
  {
    id: "F-202",
    sectionId: "S-102",
    name: "열원센터 압력센서",
    type: "센서",
    status: "caution",
    x: 565,
    y: 235,
    address: "열원센터 정문",
    lastInspection: "2026-06-16 08:40",
    recentAlarm: "압력 변동 주의",
    actionStatus: "관제 확인 중"
  },
  {
    id: "F-203",
    sectionId: "S-103",
    name: "업무지구 누수감지 센서",
    type: "센서",
    status: "risk",
    x: 660,
    y: 420,
    address: "업무지구 3블록",
    lastInspection: "2026-06-15 17:10",
    recentAlarm: "누수 의심",
    actionStatus: "현장 출동 요청"
  },
  {
    id: "F-204",
    sectionId: "S-104",
    name: "병원지구 맨홀",
    type: "맨홀",
    status: "unknown",
    x: 350,
    y: 520,
    address: "병원지구 남측",
    lastInspection: "기록 없음",
    recentAlarm: "없음",
    actionStatus: "점검 필요"
  }
];

export const alerts = [
  { id: "A-301", facilityId: "F-202", severity: "caution", message: "압력 변동 주의", time: "2026-06-16 10:12" },
  { id: "A-302", facilityId: "F-203", severity: "risk", message: "누수 의심", time: "2026-06-16 10:27" },
  { id: "A-303", facilityId: "F-203", severity: "risk", message: "온도 급락", time: "2026-06-16 10:31" }
];
```

- [ ] **Step 2: Import data in `src/app.js`**

Replace `src/app.js` with this content:

```js
import { facilities, menuItems, pipelineSections, summaryMetrics } from "./data.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="boot-screen">
    <h1>열수송관 감시시스템</h1>
    <p>메뉴 ${menuItems.length}개, 관로 ${pipelineSections.length}개, 설비 ${facilities.length}개, 상태 카드 ${summaryMetrics.length}개를 불러왔습니다.</p>
  </main>
`;
```

- [ ] **Step 3: Open the app manually**

Open `C:\Users\user\Documents\열수송관 감시시스템\index.html` in a browser.

Expected: The page reports menu 5, pipeline 4, facility 4, and status card 4.

- [ ] **Step 4: Commit**

Run:

```bash
git add src/data.js src/app.js
git commit -m "feat: add sample monitoring data"
```

Expected: A commit records the sample operational data. If `git` is unavailable, record that verification in the final handoff and continue without a commit.

---

### Task 3: Render Top Navigation And Status Cards

**Files:**
- Modify: `src/app.js`
- Modify: `src/styles.css`

- [ ] **Step 1: Replace `src/app.js` with navigation and status rendering**

Use this content:

```js
import { menuItems, summaryMetrics } from "./data.js";

const app = document.querySelector("#app");

let activeMenu = "monitoring";

function statusClass(status) {
  return `status-${status}`;
}

function renderTopNav() {
  return `
    <nav class="top-nav" aria-label="주요 메뉴">
      <div class="brand">열수송관 통합 관제</div>
      <div class="nav-actions">
        ${menuItems
          .map(
            (item) => `
              <button class="nav-button ${item.id === activeMenu ? "is-active" : ""}" data-menu-id="${item.id}">
                ${item.label}
              </button>
            `
          )
          .join("")}
      </div>
    </nav>
  `;
}

function renderStatusCards() {
  return `
    <section class="status-grid" aria-label="상태 요약">
      ${summaryMetrics
        .map(
          (metric) => `
            <article class="status-card ${statusClass(metric.status)}">
              <span>${metric.label}</span>
              <strong>${metric.value}</strong>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function renderPreparationScreen(label) {
  return `
    <section class="preparation-screen">
      <h1>${label}</h1>
      <p>해당 업무 화면은 관제 지도 대시보드 다음 단계에서 확장합니다.</p>
    </section>
  `;
}

function render() {
  const activeLabel = menuItems.find((item) => item.id === activeMenu)?.label ?? "열수송관 감시시스템";
  const body = activeMenu === "monitoring" ? renderStatusCards() : renderPreparationScreen(activeLabel);

  app.innerHTML = `
    ${renderTopNav()}
    <main class="page-shell">
      ${body}
    </main>
  `;
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-menu-id]");
  if (!button) return;
  activeMenu = button.dataset.menuId;
  render();
});

render();
```

- [ ] **Step 2: Append layout styles to `src/styles.css`**

Append this content:

```css
.boot-screen,
.preparation-screen {
  display: grid;
  min-height: calc(100vh - 72px);
  place-content: center;
  padding: 48px;
  text-align: center;
}

.boot-screen h1,
.preparation-screen h1 {
  margin: 0 0 12px;
  font-size: 32px;
}

.boot-screen p,
.preparation-screen p {
  margin: 0;
  color: var(--muted);
}

.top-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  padding: 0 24px;
  background: var(--brand-strong);
  color: #ffffff;
  box-shadow: var(--shadow);
}

.brand {
  font-size: 20px;
  font-weight: 800;
  white-space: nowrap;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-button {
  min-height: 42px;
  padding: 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  cursor: pointer;
  white-space: nowrap;
}

.nav-button:hover,
.nav-button.is-active {
  background: #ffffff;
  color: var(--brand-strong);
}

.page-shell {
  padding: 18px;
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}

.status-card {
  min-height: 94px;
  padding: 18px;
  border: 1px solid var(--line);
  border-left: 8px solid var(--unknown);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: 0 4px 16px rgba(18, 35, 48, 0.08);
}

.status-card span {
  display: block;
  margin-bottom: 10px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 700;
}

.status-card strong {
  font-size: 28px;
}

.status-normal {
  border-left-color: var(--normal);
}

.status-caution {
  border-left-color: var(--caution);
}

.status-risk {
  border-left-color: var(--risk);
}

.status-unknown {
  border-left-color: var(--unknown);
}
```

- [ ] **Step 3: Open the app manually**

Open `C:\Users\user\Documents\열수송관 감시시스템\index.html` in a browser.

Expected: The fixed top menu shows five buttons. The monitoring page shows four status cards. Clicking any non-monitoring menu shows a preparation screen.

- [ ] **Step 4: Commit**

Run:

```bash
git add src/app.js src/styles.css
git commit -m "feat: add navigation and status summary"
```

Expected: A commit records navigation and status summary rendering. If `git` is unavailable, record that verification in the final handoff and continue without a commit.

---

### Task 4: Render Three-Column Monitoring Workspace

**Files:**
- Modify: `src/app.js`
- Modify: `src/styles.css`

- [ ] **Step 1: Replace `src/app.js` with dashboard rendering**

Use this content:

```js
import {
  alerts,
  facilities,
  menuItems,
  pipelineSections,
  statusLabels,
  summaryMetrics
} from "./data.js";

const app = document.querySelector("#app");

let activeMenu = "monitoring";
let selectedFacilityId = facilities[0].id;
let searchText = "";
let statusFilter = "all";

function statusClass(status) {
  return `status-${status}`;
}

function getSelectedFacility() {
  return facilities.find((facility) => facility.id === selectedFacilityId) ?? facilities[0];
}

function getFacilityAlerts(facilityId) {
  return alerts.filter((alert) => alert.facilityId === facilityId);
}

function getFilteredFacilities() {
  return facilities.filter((facility) => {
    const matchesSearch = `${facility.name} ${facility.type} ${facility.address}`
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === "all" || facility.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
}

function renderTopNav() {
  return `
    <nav class="top-nav" aria-label="주요 메뉴">
      <div class="brand">열수송관 통합 관제</div>
      <div class="nav-actions">
        ${menuItems
          .map(
            (item) => `
              <button class="nav-button ${item.id === activeMenu ? "is-active" : ""}" data-menu-id="${item.id}">
                ${item.label}
              </button>
            `
          )
          .join("")}
      </div>
    </nav>
  `;
}

function renderStatusCards() {
  return `
    <section class="status-grid" aria-label="상태 요약">
      ${summaryMetrics
        .map(
          (metric) => `
            <article class="status-card ${statusClass(metric.status)}">
              <span>${metric.label}</span>
              <strong>${metric.value}</strong>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function renderFacilityList() {
  const filteredFacilities = getFilteredFacilities();

  return `
    <aside class="panel left-panel">
      <div class="panel-header">
        <h2>구간·설비 목록</h2>
        <span>${filteredFacilities.length}개 표시</span>
      </div>
      <input class="search-input" data-search type="search" value="${searchText}" placeholder="설비명, 유형, 위치 검색">
      <div class="filter-row" role="group" aria-label="상태 필터">
        ${[
          ["all", "전체"],
          ["normal", "정상"],
          ["caution", "주의"],
          ["risk", "위험"],
          ["unknown", "미점검"]
        ]
          .map(
            ([value, label]) => `
              <button class="filter-button ${statusFilter === value ? "is-active" : ""}" data-status-filter="${value}">
                ${label}
              </button>
            `
          )
          .join("")}
      </div>
      <div class="facility-list">
        ${filteredFacilities
          .map(
            (facility) => `
              <button class="facility-item ${facility.id === selectedFacilityId ? "is-selected" : ""}" data-facility-id="${facility.id}">
                <span class="status-dot ${statusClass(facility.status)}"></span>
                <span>
                  <strong>${facility.name}</strong>
                  <small>${facility.type} · ${facility.address}</small>
                </span>
              </button>
            `
          )
          .join("")}
      </div>
    </aside>
  `;
}

function renderMap() {
  return `
    <section class="panel map-panel" aria-label="관로 지도">
      <div class="panel-header">
        <h2>지도: 관로 + 센서 + 알람 위치</h2>
        <span>샘플 지도</span>
      </div>
      <svg class="map-canvas" viewBox="0 0 900 620" role="img" aria-label="열수송관 관제 지도">
        <rect x="0" y="0" width="900" height="620" class="map-bg"></rect>
        <path d="M80 155 H810 M80 305 H810 M80 455 H810 M170 80 V560 M330 80 V560 M520 80 V560 M710 80 V560" class="map-grid"></path>
        <text x="92" y="142" class="map-label">중앙공원</text>
        <text x="430" y="218" class="map-label">열원센터</text>
        <text x="710" y="195" class="map-label">업무지구</text>
        <text x="360" y="545" class="map-label">병원지구</text>
        ${pipelineSections
          .map(
            (section) => `
              <polyline points="${section.path}" class="pipeline-line ${statusClass(section.status)}" data-section-id="${section.id}"></polyline>
            `
          )
          .join("")}
        ${facilities
          .map(
            (facility) => `
              <g class="map-marker ${facility.id === selectedFacilityId ? "is-selected" : ""}" data-facility-id="${facility.id}" tabindex="0">
                <circle cx="${facility.x}" cy="${facility.y}" r="15" class="marker-ring ${statusClass(facility.status)}"></circle>
                <circle cx="${facility.x}" cy="${facility.y}" r="7" class="marker-core"></circle>
                <text x="${facility.x + 18}" y="${facility.y - 12}" class="marker-label">${facility.name}</text>
              </g>
            `
          )
          .join("")}
      </svg>
    </section>
  `;
}

function renderDetailPanel() {
  const facility = getSelectedFacility();
  const facilityAlerts = getFacilityAlerts(facility.id);

  return `
    <aside class="panel right-panel">
      <div class="panel-header">
        <h2>선택 설비 상세</h2>
        <span class="detail-status ${statusClass(facility.status)}">${statusLabels[facility.status]}</span>
      </div>
      <section class="detail-block">
        <h3>${facility.name}</h3>
        <dl>
          <div><dt>설비 ID</dt><dd>${facility.id}</dd></div>
          <div><dt>유형</dt><dd>${facility.type}</dd></div>
          <div><dt>위치</dt><dd>${facility.address}</dd></div>
          <div><dt>최근 점검</dt><dd>${facility.lastInspection}</dd></div>
          <div><dt>최근 알람</dt><dd>${facility.recentAlarm}</dd></div>
          <div><dt>조치 상태</dt><dd>${facility.actionStatus}</dd></div>
        </dl>
      </section>
      <section class="detail-block">
        <h3>최근 알람</h3>
        ${
          facilityAlerts.length
            ? `<ul class="alert-list">${facilityAlerts
                .map((alert) => `<li class="${statusClass(alert.severity)}"><strong>${alert.message}</strong><span>${alert.time}</span></li>`)
                .join("")}</ul>`
            : `<p class="empty-text">최근 알람이 없습니다.</p>`
        }
      </section>
    </aside>
  `;
}

function renderDashboard() {
  return `
    ${renderStatusCards()}
    <section class="dashboard-grid">
      ${renderFacilityList()}
      ${renderMap()}
      ${renderDetailPanel()}
    </section>
  `;
}

function renderPreparationScreen(label) {
  return `
    <section class="preparation-screen">
      <h1>${label}</h1>
      <p>해당 업무 화면은 관제 지도 대시보드 다음 단계에서 확장합니다.</p>
    </section>
  `;
}

function render() {
  const activeLabel = menuItems.find((item) => item.id === activeMenu)?.label ?? "열수송관 감시시스템";
  const body = activeMenu === "monitoring" ? renderDashboard() : renderPreparationScreen(activeLabel);

  app.innerHTML = `
    ${renderTopNav()}
    <main class="page-shell">
      ${body}
    </main>
  `;
}

app.addEventListener("click", (event) => {
  const menuButton = event.target.closest("[data-menu-id]");
  if (menuButton) {
    activeMenu = menuButton.dataset.menuId;
    render();
    return;
  }

  const filterButton = event.target.closest("[data-status-filter]");
  if (filterButton) {
    statusFilter = filterButton.dataset.statusFilter;
    render();
    return;
  }

  const facilityTarget = event.target.closest("[data-facility-id]");
  if (facilityTarget) {
    selectedFacilityId = facilityTarget.dataset.facilityId;
    render();
  }
});

app.addEventListener("input", (event) => {
  if (!event.target.matches("[data-search]")) return;
  searchText = event.target.value;
  render();
  const searchInput = document.querySelector("[data-search]");
  searchInput?.focus();
});

render();
```

- [ ] **Step 2: Append dashboard styles to `src/styles.css`**

Append this content:

```css
.dashboard-grid {
  display: grid;
  grid-template-columns: 300px minmax(540px, 1fr) 320px;
  gap: 16px;
  min-height: calc(100vh - 202px);
}

.panel {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: 0 4px 16px rgba(18, 35, 48, 0.08);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 56px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  background: var(--surface-soft);
}

.panel-header h2 {
  margin: 0;
  font-size: 17px;
}

.panel-header span {
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
}

.search-input {
  width: calc(100% - 32px);
  height: 42px;
  margin: 16px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0 16px 12px;
}

.filter-button {
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: #ffffff;
  color: var(--muted);
  cursor: pointer;
}

.filter-button.is-active,
.filter-button:hover {
  border-color: var(--brand);
  color: var(--brand);
  font-weight: 800;
}

.facility-list {
  display: grid;
  gap: 8px;
  padding: 0 16px 16px;
}

.facility-item {
  display: grid;
  grid-template-columns: 14px 1fr;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 64px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #ffffff;
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.facility-item:hover,
.facility-item.is-selected {
  border-color: var(--brand);
  background: #edf7fb;
}

.facility-item strong,
.facility-item small {
  display: block;
}

.facility-item small {
  margin-top: 4px;
  color: var(--muted);
}

.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: var(--unknown);
}

.status-dot.status-normal,
.detail-status.status-normal,
.alert-list li.status-normal {
  background: var(--normal);
}

.status-dot.status-caution,
.detail-status.status-caution,
.alert-list li.status-caution {
  background: var(--caution);
}

.status-dot.status-risk,
.detail-status.status-risk,
.alert-list li.status-risk {
  background: var(--risk);
}

.status-dot.status-unknown,
.detail-status.status-unknown,
.alert-list li.status-unknown {
  background: var(--unknown);
}

.map-panel {
  min-width: 0;
}

.map-canvas {
  display: block;
  width: 100%;
  height: calc(100vh - 260px);
  min-height: 520px;
}

.map-bg {
  fill: #dfe9ed;
}

.map-grid {
  fill: none;
  stroke: rgba(82, 105, 119, 0.28);
  stroke-width: 2;
}

.map-label,
.marker-label {
  fill: #293947;
  font-size: 18px;
  font-weight: 800;
}

.pipeline-line {
  fill: none;
  stroke-width: 12;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pipeline-line.status-normal {
  stroke: var(--normal);
}

.pipeline-line.status-caution {
  stroke: var(--caution);
}

.pipeline-line.status-risk {
  stroke: var(--risk);
}

.pipeline-line.status-unknown {
  stroke: var(--unknown);
  stroke-dasharray: 12 10;
}

.map-marker {
  cursor: pointer;
}

.marker-ring {
  fill: #ffffff;
  stroke-width: 6;
}

.marker-ring.status-normal {
  stroke: var(--normal);
}

.marker-ring.status-caution {
  stroke: var(--caution);
}

.marker-ring.status-risk {
  stroke: var(--risk);
}

.marker-ring.status-unknown {
  stroke: var(--unknown);
}

.marker-core {
  fill: #182632;
}

.map-marker.is-selected .marker-ring {
  filter: drop-shadow(0 0 8px rgba(0, 0, 0, 0.35));
  stroke-width: 8;
}

.detail-status {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  color: #ffffff;
}

.detail-block {
  padding: 16px;
  border-bottom: 1px solid var(--line);
}

.detail-block h3 {
  margin: 0 0 14px;
  font-size: 18px;
}

.detail-block dl {
  display: grid;
  gap: 10px;
  margin: 0;
}

.detail-block dl div {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 8px;
}

.detail-block dt {
  color: var(--muted);
  font-weight: 800;
}

.detail-block dd {
  margin: 0;
}

.alert-list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.alert-list li {
  display: grid;
  gap: 4px;
  padding: 10px;
  border-radius: 6px;
  color: #ffffff;
}

.alert-list span {
  font-size: 12px;
  opacity: 0.9;
}

.empty-text {
  margin: 0;
  color: var(--muted);
}
```

- [ ] **Step 3: Open the app manually**

Open `C:\Users\user\Documents\열수송관 감시시스템\index.html` in a browser.

Expected: The monitoring page shows left list, center SVG map, and right detail panel. Clicking a list item or map marker changes the selected facility detail. Searching and status filters update the left list.

- [ ] **Step 4: Commit**

Run:

```bash
git add src/app.js src/styles.css
git commit -m "feat: add monitoring dashboard workspace"
```

Expected: A commit records the interactive three-column dashboard. If `git` is unavailable, record that verification in the final handoff and continue without a commit.

---

### Task 5: Add Project README And Manual Verification Checklist

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create `README.md`**

Create `README.md` with this content:

```markdown
# 열수송관 감시시스템

지도 기반 열수송관 감시시스템의 1차 정적 웹 시제품입니다.

## 실행 방법

브라우저에서 `index.html` 파일을 엽니다.

Windows 기준 경로:

`C:\Users\user\Documents\열수송관 감시시스템\index.html`

## 1차 시제품 범위

- 최상단 메뉴: 열수송관 감시시스템, 굴착시스템 연동, 현장점검, 도면편집, 로그인
- 상단 상태 요약: 전체 상태, 미조치 알람, 오늘 점검률, 위험 구간 수
- 왼쪽 패널: 구간·설비 목록, 검색, 상태 필터
- 중앙 패널: 샘플 지도, 관로, 센서, 알람 위치
- 오른쪽 패널: 선택 설비 상세, 최근 점검, 최근 알람, 조치 상태
- 샘플 데이터 기반 화면 동작

## 확인 항목

- 최상단 메뉴 5개가 표시된다.
- 열수송관 감시시스템 화면에서 상태 카드 4개가 표시된다.
- 왼쪽 설비 목록에서 항목을 선택하면 오른쪽 상세 정보가 바뀐다.
- 지도 마커를 선택하면 오른쪽 상세 정보가 바뀐다.
- 검색어 입력과 상태 필터가 설비 목록에 반영된다.
- 굴착시스템 연동, 현장점검, 도면편집, 로그인 메뉴는 각각 준비 화면을 표시한다.

## 다음 단계

실제 자료가 준비되면 GIS, CAD, Excel, PDF, 도면 데이터를 확인하고 `src/data.js`의 샘플 데이터를 표준 데이터 구조로 교체합니다.
```

- [ ] **Step 2: Open the README**

Open `C:\Users\user\Documents\열수송관 감시시스템\README.md`.

Expected: The README explains how to run the prototype and lists verification items.

- [ ] **Step 3: Commit**

Run:

```bash
git add README.md
git commit -m "docs: add prototype usage guide"
```

Expected: A commit records the README. If `git` is unavailable, record that verification in the final handoff and continue without a commit.

---

### Task 6: Final Manual Verification

**Files:**
- Verify: `index.html`
- Verify: `src/data.js`
- Verify: `src/app.js`
- Verify: `src/styles.css`
- Verify: `README.md`

- [ ] **Step 1: Open the prototype**

Open:

```text
C:\Users\user\Documents\열수송관 감시시스템\index.html
```

Expected: The prototype opens without a local development server.

- [ ] **Step 2: Verify the top navigation**

Click each top navigation item in this order:

```text
열수송관 감시시스템
굴착시스템 연동
현장점검
도면편집
로그인
```

Expected: The monitoring menu shows the dashboard. The other menus show their matching preparation screen.

- [ ] **Step 3: Verify monitoring interactions**

On the monitoring page:

```text
1. Click "열원센터 압력센서" in the left list.
2. Confirm the right panel shows "F-202" and "압력 변동 주의".
3. Click the "업무지구 누수감지 센서" map marker.
4. Confirm the right panel shows "F-203", "누수 의심", and "현장 출동 요청".
5. Type "병원" in the search input.
6. Confirm only "병원지구 맨홀" remains in the list.
7. Click the "위험" filter.
8. Confirm the list reflects the active risk filter.
```

Expected: Each interaction updates the visible UI without page errors.

- [ ] **Step 4: Verify the source files contain no incomplete markers**

Run:

```powershell
$patterns = @('TO' + 'DO', 'TB' + 'D', '???')
Select-String -Path index.html,src/data.js,src/app.js,src/styles.css,README.md -Pattern $patterns
```

Expected: No matches.

- [ ] **Step 5: Commit**

Run:

```bash
git status --short
```

Expected: No uncommitted files remain if `git` is available. If `git` is unavailable, report the created files and manual verification result in the final handoff.
