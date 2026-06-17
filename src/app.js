const app = document.querySelector("#app");
const {
  alerts,
  assetMetrics,
  excavationRequests,
  facilities,
  fieldInspections,
  menuItems,
  organization,
  pipelineSections,
  sensorSections,
  statusLabels
} = window.HeatPipelineData;

let activeMenu = "facility";
let activeMetricDetailId = null;
let selectedFacilityId = facilities[0].id;
let mapSearchText = "";
let mapStatusFilter = "all";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function statusClass(status) {
  return `status-${status}`;
}

function getSelectedMetric() {
  return assetMetrics.find((metric) => metric.id === activeMetricDetailId) ?? assetMetrics[0];
}

function getSelectedFacility() {
  return facilities.find((facility) => facility.id === selectedFacilityId) ?? facilities[0];
}

function getFacilityAlerts(facilityId) {
  return alerts.filter((alert) => alert.facilityId === facilityId);
}

function getFilteredFacilities() {
  const normalizedSearch = mapSearchText.trim().toLowerCase();

  return facilities.filter((facility) => {
    const searchableText = [facility.name, facility.type, facility.address].join(" ").toLowerCase();
    const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);
    const matchesStatus = mapStatusFilter === "all" || facility.status === mapStatusFilter;
    return matchesSearch && matchesStatus;
  });
}

function renderTopHeader() {
  return `
    <header class="top-header">
      <div class="system-title">
        <span class="title-mark"></span>
        <div>
          <h1>${escapeHtml(organization.systemTitle)}</h1>
          <p>District heating asset, inspection, excavation and document control</p>
        </div>
      </div>
      <div class="org-block" aria-label="기관 및 사용자 정보">
        <div class="org-logo">
          <span class="logo-symbol">NHP</span>
          <span>
            <strong>${escapeHtml(organization.logoTitle)}</strong>
            <small>${escapeHtml(organization.logoSubtitle)}</small>
          </span>
        </div>
        <div class="user-line">사용자 : ${escapeHtml(organization.operator)}</div>
      </div>
    </header>
  `;
}

function renderTopNav() {
  return `
    <nav class="top-nav" aria-label="주요 메뉴">
      ${menuItems
        .map((item) => {
          const isActive = item.id === activeMenu;
          return `
            <button class="nav-button ${isActive ? "is-active" : ""}" data-menu-id="${escapeHtml(item.id)}"${isActive ? ' aria-current="page"' : ""}>
              ${escapeHtml(item.label)}
            </button>
          `;
        })
        .join("")}
    </nav>
  `;
}

function renderMetricCards() {
  return `
    <aside class="metric-rail" aria-label="시설물 요약">
      ${assetMetrics
        .map((metric) => {
          return `
            <button class="metric-card ${statusClass(metric.status)}" data-metric-id="${escapeHtml(metric.id)}" aria-label="${escapeHtml(metric.label)} 상세 화면으로 이동">
              <span class="metric-label">${escapeHtml(metric.label)}</span>
              <strong>${escapeHtml(metric.value)}</strong>
              <small>${escapeHtml(metric.unit)}</small>
            </button>
          `;
        })
        .join("")}
    </aside>
  `;
}

function renderInspectionPanel() {
  return `
    <section class="home-panel inspection-panel">
      <div class="panel-title">
        <span>FIELD</span>
        <h2>주요 현장점검</h2>
      </div>
      <ul class="work-list">
        ${fieldInspections
          .map(
            (item) => `
              <li>
                <span class="check-icon">✓</span>
                <div>
                  <strong>${escapeHtml(item.site)}</strong>
                  <p>${escapeHtml(item.note)}</p>
                </div>
                <em>${escapeHtml(item.status)}</em>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderExcavationPanel() {
  return `
    <section class="home-panel excavation-panel">
      <div class="panel-title">
        <span>DIGGING</span>
        <h2>굴착시스템 금일접수</h2>
      </div>
      <ul class="work-list compact">
        ${excavationRequests
          .map(
            (item) => `
              <li>
                <span class="risk-badge ${item.risk === "위험" ? "is-risk" : "is-caution"}">${escapeHtml(item.risk)}</span>
                <div>
                  <strong>${escapeHtml(item.location)}</strong>
                  <p>${escapeHtml(item.work)}</p>
                </div>
                <em>${escapeHtml(item.receivedAt)}</em>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderSensorPanel() {
  return `
    <aside class="home-panel sensor-panel">
      <div class="sensor-heading">
        <span class="sensor-alert"></span>
        <h2>감지 센서<br>이상 구간</h2>
      </div>
      <ul class="sensor-list">
        ${sensorSections
          .map(
            (sensor) => `
              <li class="${sensor.status === "이상" ? "is-risk" : sensor.status === "주의" ? "is-caution" : "is-normal"}">
                <strong>${escapeHtml(sensor.name)}</strong>
                <span>${escapeHtml(sensor.section)} · ${escapeHtml(sensor.status)}</span>
                <p>${escapeHtml(sensor.message)}</p>
              </li>
            `
          )
          .join("")}
      </ul>
    </aside>
  `;
}

function renderMetricDetail() {
  const metric = getSelectedMetric();

  return `
    <section class="metric-detail-page">
      <div class="metric-detail-top">
        <button class="back-button" data-back-home type="button">← 메인화면</button>
        <div>
          <span>FACILITY DETAIL</span>
          <h2>${escapeHtml(metric.label)} 상세 조회</h2>
        </div>
      </div>

      <div class="metric-detail-grid">
        <aside class="metric-detail-rail">
          <div class="metric-card ${statusClass(metric.status)} is-selected">
            <span class="metric-label">${escapeHtml(metric.label)}</span>
            <strong>${escapeHtml(metric.value)}</strong>
            <small>${escapeHtml(metric.unit)}</small>
          </div>
          <section class="detail-side">
            <h3>${escapeHtml(metric.detailTitle)}</h3>
            <p>${escapeHtml(metric.label)} 기준 주요 현황을 관경, 구간, 상태별로 확인합니다.</p>
          </section>
        </aside>

        <main class="detail-workspace">
          <div class="detail-search">
            <span>${escapeHtml(metric.searchTitle)}</span>
          </div>
          <section class="detail-table-panel">
            <h3>${escapeHtml(metric.bodyTitle)}</h3>
            <table>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>수량/위치</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                ${metric.rows
                  .map(
                    (row) => `
                      <tr>
                        <td>${escapeHtml(row[0])}</td>
                        <td>${escapeHtml(row[1])}</td>
                        <td><span class="table-status">${escapeHtml(row[2])}</span></td>
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </section>
        </main>
      </div>
    </section>
  `;
}

function renderFacilityHome() {
  return `
    <section class="home-grid">
      ${renderMetricCards()}
      <main class="home-main">
        <section class="home-panels">
          ${renderInspectionPanel()}
          ${renderExcavationPanel()}
          ${renderSensorPanel()}
        </section>
      </main>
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
      <input class="search-input" data-map-search type="search" value="${escapeHtml(mapSearchText)}" placeholder="설비명, 유형, 위치 검색" aria-label="설비 검색">
      <div class="filter-row" role="group" aria-label="상태 필터">
        ${[
          ["all", "전체"],
          ["normal", statusLabels.normal],
          ["caution", statusLabels.caution],
          ["risk", statusLabels.risk],
          ["unknown", statusLabels.unknown]
        ]
          .map(
            ([value, label]) => `
              <button class="filter-button ${mapStatusFilter === value ? "is-active" : ""}" data-status-filter="${value}" aria-pressed="${mapStatusFilter === value ? "true" : "false"}">
                ${escapeHtml(label)}
              </button>
            `
          )
          .join("")}
      </div>
      <div class="facility-list">
        ${
          filteredFacilities.length
            ? filteredFacilities
                .map(
                  (facility) => `
                    <button class="facility-item ${facility.id === selectedFacilityId ? "is-selected" : ""}" data-facility-id="${escapeHtml(facility.id)}">
                      <span class="status-dot ${statusClass(facility.status)}"></span>
                      <span>
                        <strong>${escapeHtml(facility.name)}</strong>
                        <small>${escapeHtml(facility.type)} · ${escapeHtml(facility.address)}</small>
                      </span>
                    </button>
                  `
                )
                .join("")
            : `<p class="empty-text">조건에 맞는 설비가 없습니다.</p>`
        }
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
        ${pipelineSections
          .map(
            (section) => `
              <polyline points="${escapeHtml(section.path)}" class="pipeline-line ${statusClass(section.status)}" data-section-id="${escapeHtml(section.id)}"></polyline>
            `
          )
          .join("")}
        ${facilities
          .map(
            (facility) => `
              <g class="map-marker ${facility.id === selectedFacilityId ? "is-selected" : ""}" data-facility-id="${escapeHtml(facility.id)}" tabindex="0" role="button" aria-label="${escapeHtml(facility.name)} 선택">
                <circle cx="${facility.x}" cy="${facility.y}" r="15" class="marker-ring ${statusClass(facility.status)}"></circle>
                <circle cx="${facility.x}" cy="${facility.y}" r="7" class="marker-core"></circle>
                <text x="${facility.x + 18}" y="${facility.y - 12}" class="marker-label">${escapeHtml(facility.name)}</text>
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
        <span class="detail-status ${statusClass(facility.status)}">${escapeHtml(statusLabels[facility.status])}</span>
      </div>
      <section class="detail-block">
        <h3>${escapeHtml(facility.name)}</h3>
        <dl>
          <div><dt>설비 ID</dt><dd>${escapeHtml(facility.id)}</dd></div>
          <div><dt>유형</dt><dd>${escapeHtml(facility.type)}</dd></div>
          <div><dt>위치</dt><dd>${escapeHtml(facility.address)}</dd></div>
          <div><dt>최근 점검</dt><dd>${escapeHtml(facility.lastInspection)}</dd></div>
          <div><dt>최근 알람</dt><dd>${escapeHtml(facility.recentAlarm)}</dd></div>
          <div><dt>조치 상태</dt><dd>${escapeHtml(facility.actionStatus)}</dd></div>
        </dl>
      </section>
      <section class="detail-block">
        <h3>최근 알람</h3>
        ${
          facilityAlerts.length
            ? `<ul class="alert-list">${facilityAlerts
                .map((alert) => `<li class="${statusClass(alert.severity)}"><strong>${escapeHtml(alert.message)}</strong><span>${escapeHtml(alert.time)}</span></li>`)
                .join("")}</ul>`
            : `<p class="empty-text">최근 알람이 없습니다.</p>`
        }
      </section>
    </aside>
  `;
}

function renderMapWorkspace() {
  return `
    <section class="map-workspace">
      ${renderFacilityList()}
      ${renderMap()}
      ${renderDetailPanel()}
    </section>
  `;
}

function renderDraftScreen(config) {
  return `
    <section class="draft-screen">
      <div class="draft-header">
        <span>${escapeHtml(config.eyebrow)}</span>
        <h2>${escapeHtml(config.title)}</h2>
      </div>
      <div class="draft-body">
        <aside>
          <strong>${escapeHtml(config.sideTitle)}</strong>
          <p>${escapeHtml(config.sideText)}</p>
        </aside>
        <main>
          <h3>${escapeHtml(config.bodyTitle)}</h3>
          <p>${escapeHtml(config.bodyText)}</p>
        </main>
      </div>
    </section>
  `;
}

function renderActiveScreen() {
  if (activeMenu === "facility" && activeMetricDetailId) return renderMetricDetail();
  if (activeMenu === "facility") return renderFacilityHome();
  if (activeMenu === "map") return renderMapWorkspace();
  if (activeMenu === "inspection") {
    return renderDraftScreen({
      eyebrow: "FIELD INSPECTION",
      title: "현장점검",
      sideTitle: "점검 업무",
      sideText: "PDF 초안의 별도 작성 영역입니다.",
      bodyTitle: "점검 목록 및 결과 등록",
      bodyText: "주요 현장, 점검일, 담당자, 사진, 조치 상태를 연결하는 화면으로 확장합니다."
    });
  }
  if (activeMenu === "excavation") {
    return renderDraftScreen({
      eyebrow: "EXCAVATION",
      title: "굴착시스템",
      sideTitle: "굴착 연동",
      sideText: "굴착 시스템 별도 창 OPEN 흐름을 반영합니다.",
      bodyTitle: "굴착 접수 및 위험반경 확인",
      bodyText: "접수 위치, 공사 종류, 관로 중첩 여부, 위험도를 지도와 함께 확인합니다."
    });
  }
  if (activeMenu === "data") {
    return renderDraftScreen({
      eyebrow: "DATA INPUT",
      title: "DATA입력",
      sideTitle: "섹션별 입력",
      sideText: "공사, 배관, 수요처, 밸브, TP, WLU, CP 데이터를 관리합니다.",
      bodyTitle: "각 섹션별 정보 입력",
      bodyText: "표준 데이터 구조에 맞춰 현장 자료를 입력하고 검증하는 화면입니다."
    });
  }
  if (activeMenu === "drawing") {
    return renderDraftScreen({
      eyebrow: "DRAWING EDITOR",
      title: "도면편집",
      sideTitle: "도면 작업",
      sideText: "PDF 초안의 추후 작성 영역입니다.",
      bodyTitle: "관로 및 설비 도면 편집",
      bodyText: "관로, 설비, 센서 위치를 편집하고 이력을 남기는 화면으로 확장합니다."
    });
  }
  if (activeMenu === "completion") {
    return renderDraftScreen({
      eyebrow: "DOCUMENTS",
      title: "준공도서",
      sideTitle: "공사명 리스트",
      sideText: "공사명 검색과 준공도서 조회 흐름을 반영합니다.",
      bodyTitle: "준공도서 확인 및 다운로드",
      bodyText: "공사별 준공도서, 도면, 첨부 자료를 검색하고 다운로드합니다."
    });
  }
  return renderDraftScreen({
    eyebrow: "SESSION",
    title: "로그인·아웃",
    sideTitle: "사용자 관리",
    sideText: "별도 관리자 ID 생성 흐름을 반영합니다.",
    bodyTitle: "로그인 별도 창 OPEN",
    bodyText: "관리자, 관제자, 점검자 권한을 구분하는 인증 화면으로 확장합니다."
  });
}

function render() {
  app.innerHTML = `
    ${renderTopHeader()}
    ${renderTopNav()}
    <main class="page-shell">
      ${renderActiveScreen()}
    </main>
  `;
}

function selectFacility(facilityId) {
  selectedFacilityId = facilityId;
  render();
}

app.addEventListener("click", (event) => {
  const menuButton = event.target.closest("[data-menu-id]");
  if (menuButton) {
    const nextMenu = menuButton.dataset.menuId;
    if (!menuItems.some((item) => item.id === nextMenu)) return;
    activeMenu = nextMenu;
    activeMetricDetailId = null;
    render();
    return;
  }

  const backButton = event.target.closest("[data-back-home]");
  if (backButton) {
    activeMetricDetailId = null;
    render();
    return;
  }

  const metricButton = event.target.closest("[data-metric-id]");
  if (metricButton) {
    activeMetricDetailId = metricButton.dataset.metricId;
    render();
    return;
  }

  const filterButton = event.target.closest("[data-status-filter]");
  if (filterButton) {
    mapStatusFilter = filterButton.dataset.statusFilter;
    render();
    return;
  }

  const facilityTarget = event.target.closest("[data-facility-id]");
  if (facilityTarget) {
    selectFacility(facilityTarget.dataset.facilityId);
  }
});

app.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const facilityTarget = event.target.closest("[data-facility-id]");
  if (!facilityTarget) return;

  if (event.key === " ") event.preventDefault();
  selectFacility(facilityTarget.dataset.facilityId);
});

app.addEventListener("input", (event) => {
  if (!event.target.matches("[data-map-search]")) return;

  const selectionStart = event.target.selectionStart;
  const selectionEnd = event.target.selectionEnd;
  mapSearchText = event.target.value;
  render();

  const searchInput = document.querySelector("[data-map-search]");
  if (!searchInput) return;

  searchInput.focus();
  searchInput.setSelectionRange(selectionStart, selectionEnd);
});

render();
