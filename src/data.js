window.HeatPipelineData = {
  organization: {
    systemTitle: "열수송관 관리시스템",
    operator: "김남훈",
    logoTitle: "(주)남양주열수급협의회",
    logoSubtitle: "Namyangju Combined Heat and Power Co., Ltd."
  },

  menuItems: [
    { id: "facility", label: "시설물 정보" },
    { id: "inspection", label: "현장점검" },
    { id: "excavation", label: "굴착시스템" },
    { id: "map", label: "위치도" },
    { id: "data", label: "DATA입력" },
    { id: "drawing", label: "도면편집" },
    { id: "completion", label: "준공도서" },
    { id: "login", label: "로그인·아웃" }
  ],

  statusLabels: {
    normal: "정상",
    caution: "주의",
    risk: "위험",
    unknown: "미점검"
  },

  assetMetrics: [
    {
      id: "pipeline",
      label: "배관연장",
      value: "42.195",
      unit: "km",
      status: "normal",
      detailTitle: "관경별 연장",
      searchTitle: "배관 검색",
      bodyTitle: "배관 라인별 정보",
      rows: [
        ["왕숙-열원센터", "12.4 km", "정상"],
        ["진접-업무지구", "9.8 km", "주의"],
        ["병원지구 순환", "7.6 km", "정상"],
        ["공동구 연결", "12.395 km", "미점검"]
      ]
    },
    {
      id: "customers",
      label: "공급 세대수",
      value: "100,000",
      unit: "세대",
      status: "normal",
      detailTitle: "공급별 세대수",
      searchTitle: "수요처 검색",
      bodyTitle: "수요처별 내용",
      rows: [
        ["왕숙지구", "42,000 세대", "공급중"],
        ["진접지구", "28,000 세대", "공급중"],
        ["별내지구", "18,000 세대", "공급중"],
        ["업무지구", "12,000 세대", "예정"]
      ]
    },
    {
      id: "valves",
      label: "밸브",
      value: "555",
      unit: "개소",
      status: "caution",
      detailTitle: "관경별 밸브현황",
      searchTitle: "밸브 검색",
      bodyTitle: "밸브정보",
      rows: [
        ["V-102", "왕숙천 횡단", "정상"],
        ["V-221", "업무지구 3블록", "점검 필요"],
        ["V-318", "열원센터 정문", "정상"],
        ["V-441", "병원지구 남측", "미점검"]
      ]
    },
    {
      id: "tp",
      label: "TP",
      value: "200",
      unit: "개소",
      status: "normal",
      detailTitle: "TP 현황",
      searchTitle: "TP 검색",
      bodyTitle: "TP정보",
      rows: [
        ["TP-011", "중앙공원 북측", "정상"],
        ["TP-045", "공동구 입구", "정상"],
        ["TP-119", "진접동 45-4", "주의"],
        ["TP-172", "별내 환승센터", "정상"]
      ]
    },
    {
      id: "wlu",
      label: "WLU",
      value: "12",
      unit: "개소",
      status: "risk",
      detailTitle: "WLU 현황",
      searchTitle: "WLU 검색",
      bodyTitle: "WLU정보",
      rows: [
        ["WLU-01", "업무지구 누수감지", "이상"],
        ["WLU-04", "진접 열원 연결", "정상"],
        ["WLU-08", "왕숙천 횡단", "주의"],
        ["WLU-12", "병원지구 남측", "정상"]
      ]
    },
    {
      id: "cp",
      label: "CP",
      value: "4",
      unit: "개소",
      status: "normal",
      detailTitle: "CP 현황",
      searchTitle: "CP 검색",
      bodyTitle: "CP정보",
      rows: [
        ["CP-01", "열원센터", "정상"],
        ["CP-02", "왕숙지구", "정상"],
        ["CP-03", "별내지구", "정상"],
        ["CP-04", "업무지구", "정상"]
      ]
    }
  ],

  fieldInspections: [
    {
      site: "왕숙지구 GTX 역사 건설공사 현장",
      note: "열수송관 매달기 현장점검 완료",
      status: "완료"
    },
    {
      site: "왕숙2지구 공동구 작업 현장",
      note: "공동구 내 열수송관 점검 완료",
      status: "완료"
    },
    {
      site: "47호선 압입 횡단구간",
      note: "압입구간 주변 도로침하 점검완료",
      status: "완료"
    },
    {
      site: "왕숙천 횡단 열수송관",
      note: "열수송관 열화상 촬영검사 완료",
      status: "완료"
    }
  ],

  excavationRequests: [
    {
      location: "남양주시 진접동 45-4",
      work: "상수도 매설공사",
      risk: "주의",
      receivedAt: "09:12"
    },
    {
      location: "남양주시 진건동 55-1",
      work: "도시가스 매설공사",
      risk: "위험",
      receivedAt: "10:35"
    }
  ],

  sensorSections: [
    {
      name: "업무지구 누수감지 센서",
      section: "S-103",
      status: "이상",
      message: "누수 의심 및 온도 급락"
    },
    {
      name: "열원센터 압력센서",
      section: "S-102",
      status: "주의",
      message: "압력 변동 주의"
    },
    {
      name: "중앙공원 밸브실",
      section: "S-101",
      status: "정상",
      message: "정상 구간"
    }
  ],

  pipelineSections: [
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
  ],

  facilities: [
    {
      id: "F-201",
      sectionId: "S-101",
      name: "중앙공원 밸브실",
      type: "밸브",
      status: "normal",
      x: 230,
      y: 325,
      address: "중앙공원 북측",
      lastInspection: "2026-06-17 09:20",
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
      lastInspection: "2026-06-17 08:40",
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
      lastInspection: "2026-06-16 17:10",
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
  ],

  alerts: [
    { id: "A-301", facilityId: "F-202", severity: "caution", message: "압력 변동 주의", time: "2026-06-17 10:12" },
    { id: "A-302", facilityId: "F-203", severity: "risk", message: "누수 의심", time: "2026-06-17 10:27" },
    { id: "A-303", facilityId: "F-203", severity: "risk", message: "온도 급락", time: "2026-06-17 10:31" }
  ]
};
