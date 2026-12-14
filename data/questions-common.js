/* ==========================================================================
   111～113 年國中教育會考 自然科電學精選 6 題 — 共享題庫（不含答案）
   說明：本檔案僅包含試題原文整理、圖表、選項、出處與分段提示，不包含解答，
         以確保學生版頁面不會外洩任何答案資訊。
   ========================================================================== */

window.CAP_CONCEPT_TABLE = [
  {
    id: "q1",
    concept: "靜電現象與接地",
    subtopics: "感應起電、自由電子轉移",
    keyPrinciple: "金屬導體中僅帶負電的自由電子可移動，質子（正電荷）不會自由移動。",
    formulaOrRule: "帶正電金屬球接地 → 缺少電子 → 地球電子流向金屬球 → 恢復電中性（不帶電）",
    year: 113,
    source: "113年會考 自然科 第26題"
  },
  {
    id: "q2",
    concept: "並聯電路與電流",
    subtopics: "安培計接法、總電流與支路電流",
    keyPrinciple: "安培計須與待測元件串聯；並聯電路總電流等於各支路電流之和。",
    formulaOrRule: "I總 = I1 + I2（總電流必大於單一支路電流）",
    year: 111,
    source: "111年會考 自然科 第48題"
  },
  {
    id: "q3",
    concept: "電功率與電能計算",
    subtopics: "電器規格判讀、單位換算",
    keyPrinciple: "電功率代表每秒消耗的電能（1 W = 1 J/s），計算焦耳時時間須換算為秒。",
    formulaOrRule: "E = P × t （1 分鐘 = 60 秒；1 W = 1 J/s）",
    year: 112,
    source: "112年會考 自然科 第34題"
  },
  {
    id: "q4",
    concept: "短路與用電安全",
    subtopics: "家庭電路、導線裸露與電熱效應",
    keyPrinciple: "電源兩線直接相通形成短路時，電流不經負載、電阻極小，電流驟增並劇烈發熱。",
    formulaOrRule: "短路 → R 極小 → I 驟增 → 發熱量（H = I²Rt）暴增引發走火",
    year: 113,
    source: "113年會考 自然科 第6題"
  },
  {
    id: "q5",
    concept: "電流的磁效應",
    subtopics: "載流長直導線磁場、安培右手定則",
    keyPrinciple: "距導線垂直距離相等處磁場強度相同；以右手拇指指電流，四指環繞即為磁場方向。",
    formulaOrRule: "磁場強度與距離成反比；導線兩側磁場方向相反（穿出 vs. 穿入）",
    year: 111,
    source: "111年會考 自然科 第16題"
  },
  {
    id: "q6",
    concept: "電磁感應與感應電流",
    subtopics: "冷次定律、磁場變化速率",
    keyPrinciple: "磁鐵進入線圈時的極性決定感應電流方向；下落速度（磁場變化率）決定電流大小。",
    formulaOrRule: "同高度由靜止自由落下 → 進線圈速度相同 → 電流大小大致相同",
    year: 113,
    source: "113年會考 自然科 第13題"
  }
];

window.CAP_QUESTIONS = [
  {
    id: "q1",
    order: 1,
    year: 113,
    questionNumber: 26,
    source: "113年國中教育會考 自然科 第26題",
    topic: "靜電現象與接地",
    tags: ["靜電感應", "接地", "電荷轉移"],
    context: null,
    stem: "將一顆裝在絕緣支架的不帶電金屬球，以感應起電的方式使金屬球帶正電。若接著再以手輕觸金屬球使其接地後，金屬球的帶電情形及其原因最可能為下列何者？",
    diagramCaption: "示意圖（依原題文字繪製概念流程：帶正電金屬球經手接地）",
    diagramSvg: `
      <svg viewBox="0 0 420 150" class="question-svg" role="img" aria-label="帶正電金屬球接地示意圖">
        <rect x="0" y="0" width="420" height="150" rx="10" fill="#f8fafc"/>
        <!-- 左側：感應起電後帶正電 -->
        <g transform="translate(95, 62)">
          <rect x="-12" y="34" width="24" height="36" rx="3" fill="#94a3b8"/>
          <rect x="-32" y="68" width="64" height="8" rx="3" fill="#64748b"/>
          <circle cx="0" cy="0" r="34" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <text x="-16" y="-8" font-size="14" font-weight="700" fill="#dc2626">+</text>
          <text x="10" y="-10" font-size="14" font-weight="700" fill="#dc2626">+</text>
          <text x="-4" y="16" font-size="14" font-weight="700" fill="#dc2626">+</text>
          <text x="0" y="92" text-anchor="middle" font-size="12" fill="#334155">1. 感應起電帶正電</text>
        </g>
        <!-- 中間箭頭 -->
        <g transform="translate(195, 62)">
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#0f52ba" stroke-width="2.5"/>
          <polygon points="22,-5 32,0 22,5" fill="#0f52ba"/>
          <text x="4" y="-12" text-anchor="middle" font-size="11" font-weight="600" fill="#0f52ba">以手輕觸</text>
        </g>
        <!-- 右側：接地 -->
        <g transform="translate(310, 62)">
          <rect x="-12" y="34" width="24" height="36" rx="3" fill="#94a3b8"/>
          <rect x="-32" y="68" width="64" height="8" rx="3" fill="#64748b"/>
          <circle cx="0" cy="0" r="34" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <text x="0" y="5" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">?</text>
          <!-- 接地符號與手接觸 -->
          <path d="M 34 0 L 66 0 L 66 44" fill="none" stroke="#334155" stroke-width="2"/>
          <line x1="52" y1="44" x2="80" y2="44" stroke="#334155" stroke-width="2"/>
          <line x1="57" y1="51" x2="75" y2="51" stroke="#334155" stroke-width="2"/>
          <line x1="62" y1="58" x2="70" y2="58" stroke="#334155" stroke-width="2"/>
          <text x="66" y="74" text-anchor="middle" font-size="11" fill="#475569">接地（地球）</text>
          <text x="0" y="92" text-anchor="middle" font-size="12" fill="#334155">2. 接地後帶電情形？</text>
        </g>
      </svg>
    `,
    options: [
      { label: "A", text: "不帶電，因地球的電子經由手流向金屬球" },
      { label: "B", text: "不帶電，因金屬球的正電荷經由手流至地球" },
      { label: "C", text: "帶正電，因感應起電後再接地，金屬球的電性不受影響" },
      { label: "D", text: "帶負電，因地球的電子經由手流向金屬球，使金屬球內負電荷總數多於正電荷" }
    ],
    hints: [
      "觀念方向：先回想金屬導體中，能夠自由移動的是帶負電的「電子」，還是帶正電的「質子」？",
      "關鍵線索：金屬球原本帶正電代表「缺少電子」，接地相當於連到電子庫存無限大的地球，電子會流向何處以達成電中性？"
    ]
  },
  {
    id: "q2",
    order: 2,
    year: 111,
    questionNumber: 48,
    source: "111年國中教育會考 自然科 第48題（第47～48題題組）",
    topic: "並聯電路與電流",
    tags: ["並聯電路", "安培計", "總電流與分電流"],
    context: "【題組背景】實驗桌上有兩個安培計（甲、乙）、兩個電阻器（丙、丁）、一個電池與數條導線，其中的電阻器為符合歐姆定律的導體，圖(二十七)為一電路圖。老師要求小玉將器材依據圖(二十七)組裝，並將兩個安培計測得的電流值記錄於實驗報告中（表十二）。",
    stem: "表(十二)為小玉報告中所記錄的電流值，若根據圖(二十七)來判斷表中 I甲 ＞ I乙 是否合理，下列的判斷與論述何者最適當？",
    dataTable: {
      caption: "表(十二) 小玉記錄之電流值",
      headers: ["安培計代號", "電流值"],
      rows: [
        ["甲 (I甲)", "200 mA"],
        ["乙 (I乙)", "100 mA"]
      ]
    },
    diagramCaption: "圖(二十七) 電路構造示意圖（依原題文字結構重繪）",
    diagramSvg: `
      <svg viewBox="0 0 420 190" class="question-svg" role="img" aria-label="圖二十七並聯電路結構圖">
        <rect x="0" y="0" width="420" height="190" rx="10" fill="#f8fafc"/>
        <!-- 上支路：安培計甲 + 電阻器丙 -->
        <polyline points="90,85 90,38 330,38 330,85" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <!-- 中支路：電阻器丁 -->
        <line x1="90" y1="85" x2="330" y2="85" stroke="#1e293b" stroke-width="2.2"/>
        <!-- 節點 -->
        <circle cx="90" cy="85" r="3.5" fill="#1e293b"/>
        <circle cx="330" cy="85" r="3.5" fill="#1e293b"/>
        <!-- 下主幹道：電池 + 安培計乙 -->
        <polyline points="90,85 90,145 162,145" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="184" y1="145" x2="260" y2="145" stroke="#1e293b" stroke-width="2.2"/>
        <polyline points="296,145 330,145 330,85" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <!-- 電池符號 -->
        <line x1="162" y1="131" x2="162" y2="159" stroke="#0f52ba" stroke-width="3"/>
        <line x1="170" y1="138" x2="170" y2="152" stroke="#0f52ba" stroke-width="2"/>
        <line x1="177" y1="131" x2="177" y2="159" stroke="#0f52ba" stroke-width="3"/>
        <line x1="184" y1="138" x2="184" y2="152" stroke="#0f52ba" stroke-width="2"/>
        <text x="152" y="130" font-size="11" font-weight="700" fill="#dc2626">+</text>
        <text x="188" y="130" font-size="11" font-weight="700" fill="#334155">−</text>
        <text x="173" y="176" text-anchor="middle" font-size="11" fill="#475569">電池</text>
        <!-- 安培計甲 -->
        <circle cx="155" cy="38" r="16" fill="#ffffff" stroke="#0f52ba" stroke-width="2.2"/>
        <text x="155" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0f52ba">A</text>
        <text x="155" y="16" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">安培計甲</text>
        <!-- 電阻器丙 -->
        <rect x="235" y="27" width="54" height="22" rx="3" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
        <text x="262" y="42" text-anchor="middle" font-size="12" font-weight="600" fill="#9a3412">丙</text>
        <text x="262" y="16" text-anchor="middle" font-size="12" fill="#475569">電阻器丙</text>
        <!-- 電阻器丁 -->
        <rect x="183" y="74" width="54" height="22" rx="3" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
        <text x="210" y="89" text-anchor="middle" font-size="12" font-weight="600" fill="#9a3412">丁</text>
        <text x="210" y="112" text-anchor="middle" font-size="12" fill="#475569">電阻器丁</text>
        <!-- 安培計乙 -->
        <circle cx="278" cy="145" r="16" fill="#ffffff" stroke="#0f52ba" stroke-width="2.2"/>
        <text x="278" y="149" text-anchor="middle" font-size="13" font-weight="700" fill="#0f52ba">A</text>
        <text x="278" y="176" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">安培計乙</text>
      </svg>
    `,
    options: [
      { label: "A", text: "合理，因為負極為電子流流出端，而甲較靠近電池負極，所以 I甲 ＞ I乙 合理" },
      { label: "B", text: "合理，因為甲測得的電流值應為流過丙與丁的電流值相加，所以 I甲 ＞ I乙 合理" },
      { label: "C", text: "不合理，因為正極為電流流出端，而乙較靠近電池正極，所以 I乙 ＞ I甲 才合理" },
      { label: "D", text: "不合理，因為乙測得的電流值應為流過丙與丁的電流值相加，所以 I乙 ＞ I甲 才合理" }
    ],
    hints: [
      "觀念方向：先追蹤電路圖中的主幹道與兩條並聯支路——哪一個安培計在單一支路上？哪一個安培計在總電路上？",
      "關鍵線索：在並聯電路中，電流大小取決於「主幹道是否匯集各支路電流」，並不會因為距離電池正極或負極較近而變大。"
    ]
  },
  {
    id: "q3",
    order: 3,
    year: 112,
    questionNumber: 34,
    source: "112年國中教育會考 自然科 第34題",
    topic: "電功率與電能計算",
    tags: ["電功率", "電能", "單位換算"],
    context: null,
    stem: "秀春買了一個電火鍋，圖為電火鍋上的電器標示。依據標示的資訊，在正常使用的情形下，此電火鍋達到最大功率時，每分鐘消耗多少的電能？",
    diagramCaption: "電火鍋電器標示示意（呈現原題關鍵額定規格：110 V、60 Hz、1200 W）",
    diagramSvg: `
      <svg viewBox="0 0 420 140" class="question-svg" role="img" aria-label="電火鍋電器標示規格圖">
        <rect x="0" y="0" width="420" height="140" rx="10" fill="#f8fafc"/>
        <rect x="85" y="18" width="250" height="104" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2"/>
        <rect x="85" y="18" width="250" height="28" rx="8" fill="#1e293b"/>
        <rect x="85" y="34" width="250" height="12" fill="#1e293b"/>
        <text x="210" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">電 器 標 示（電火鍋）</text>
        <text x="115" y="68" font-size="13" fill="#475569">額定電壓／頻率：</text>
        <text x="235" y="68" font-size="13" font-weight="700" fill="#0f172a">AC 110 V / 60 Hz</text>
        <line x1="105" y1="80" x2="315" y2="80" stroke="#e2e8f0" stroke-width="1"/>
        <text x="115" y="102" font-size="13" fill="#475569">消耗電功率：</text>
        <text x="235" y="102" font-size="14" font-weight="700" fill="#0f52ba">1200 W</text>
      </svg>
    `,
    options: [
      { label: "A", text: "20 J" },
      { label: "B", text: "110 J" },
      { label: "C", text: "1200 J" },
      { label: "D", text: "72000 J" }
    ],
    hints: [
      "觀念方向：電功率單位「瓦特（W）」的物理意義是「每秒鐘消耗多少焦耳的電能」（1 W = 1 J/s）。",
      "關鍵線索：題目問的是「每分鐘」消耗多少焦耳（J），使用 E = P × t 時，時間要換算成「秒」再相乘！"
    ]
  },
  {
    id: "q4",
    order: 4,
    year: 113,
    questionNumber: 6,
    source: "113年國中教育會考 自然科 第6題",
    topic: "短路與用電安全",
    tags: ["短路", "電線走火", "家庭電路"],
    context: null,
    stem: "小健家中電扇插頭處的電線被老鼠破壞而導致銅線裸露，如圖(四)。小健取來絕緣膠帶試圖修復，步驟如圖(五)。家人認為小健的修復方式並不適當，其原因最可能為下列何者？",
    diagramCaption: "圖(四)、圖(五) 修復步驟示意圖（依原題敘述繪製：兩條裸露銅線未分開絕緣即一起纏繞）",
    diagramSvg: `
      <svg viewBox="0 0 420 155" class="question-svg" role="img" aria-label="電線裸露與不當纏繞絕緣膠帶示意圖">
        <rect x="0" y="0" width="420" height="155" rx="10" fill="#f8fafc"/>
        <!-- 左圖：圖(四) 兩條銅線裸露 -->
        <g transform="translate(15, 16)">
          <rect x="0" y="0" width="185" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="92" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">圖(四) 銅線裸露</text>
          <!-- 外皮與兩股銅線 -->
          <rect x="20" y="48" width="46" height="28" rx="4" fill="#334155"/>
          <rect x="119" y="48" width="46" height="28" rx="4" fill="#334155"/>
          <path d="M 66 54 L 119 54" stroke="#d97706" stroke-width="4"/>
          <path d="M 66 70 L 119 70" stroke="#d97706" stroke-width="4"/>
          <text x="92" y="102" text-anchor="middle" font-size="11" fill="#b45309">兩股內線外皮破損、銅線裸露</text>
        </g>
        <!-- 右圖：圖(五) 直接一起纏繞膠帶 -->
        <g transform="translate(220, 16)">
          <rect x="0" y="0" width="185" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="92" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">圖(五) 直接纏繞外層</text>
          <rect x="20" y="48" width="46" height="28" rx="4" fill="#334155"/>
          <rect x="119" y="48" width="46" height="28" rx="4" fill="#334155"/>
          <!-- 內部擠在一起接觸 -->
          <path d="M 66 55 Q 92 64 119 55" fill="none" stroke="#d97706" stroke-width="4"/>
          <path d="M 66 69 Q 92 60 119 69" fill="none" stroke="#d97706" stroke-width="4"/>
          <!-- 外部膠帶 -->
          <rect x="70" y="44" width="45" height="36" rx="5" fill="#0f172a" fill-opacity="0.72" stroke="#475569" stroke-width="1.5"/>
          <line x1="78" y1="44" x2="86" y2="80" stroke="#64748b" stroke-width="1.5"/>
          <line x1="90" y1="44" x2="98" y2="80" stroke="#64748b" stroke-width="1.5"/>
          <line x1="102" y1="44" x2="110" y2="80" stroke="#64748b" stroke-width="1.5"/>
          <text x="92" y="102" text-anchor="middle" font-size="11" fill="#dc2626">未先各自包覆，兩銅線直接接觸</text>
        </g>
      </svg>
    `,
    options: [
      { label: "A", text: "插電後電扇雖會轉動，但轉動速率下降" },
      { label: "B", text: "插電後電扇雖會轉動，但耗電量將上升" },
      { label: "C", text: "插電後電線會發生短路，可能引發電線走火" },
      { label: "D", text: "插電後，流過電扇的電流將變大，導致電扇轉動速率過快而發生危險" }
    ],
    hints: [
      "觀念方向：電源線內通常包含兩條相鄰的導線（火線與中性線）。若直接把兩條裸露銅線綁在一起包覆，電流會走哪一條路徑？",
      "關鍵線索：電流會優先走電阻極小的捷徑而不經過電扇馬達，這會對電扇本身還是對電線造成危害？"
    ]
  },
  {
    id: "q5",
    order: 5,
    year: 111,
    questionNumber: 16,
    source: "111年國中教育會考 自然科 第16題",
    topic: "電流的磁效應",
    tags: ["電流磁效應", "安培右手定則", "載流直導線"],
    context: null,
    stem: "水平桌面上畫有由大小相等正方形組成的方格，一條導線沿著桌面上的直線水平放置，將導線通入穩定電流，如圖(五)所示。關於載流導線在桌面上 P、Q 兩點所產生的磁場強度及方向，下列何者正確？",
    diagramCaption: "圖(五) 示意圖（水平方格桌面、電流向右；P 點在導線正上方 2 格、Q 點在導線正下方 2 格）",
    diagramSvg: `
      <svg viewBox="0 0 420 190" class="question-svg" role="img" aria-label="圖五水平桌面載流導線與PQ兩點方格圖">
        <rect x="0" y="0" width="420" height="190" rx="10" fill="#f8fafc"/>
        <!-- 方格背景 6x6 格，每格24px，範圍 x:114..306, y:23..167 -->
        <g stroke="#cbd5e1" stroke-width="1" fill="#ffffff">
          <rect x="90" y="23" width="240" height="144" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
          <!-- 垂直線 -->
          <line x1="114" y1="23" x2="114" y2="167"/><line x1="138" y1="23" x2="138" y2="167"/>
          <line x1="162" y1="23" x2="162" y2="167"/><line x1="186" y1="23" x2="186" y2="167"/>
          <line x1="210" y1="23" x2="210" y2="167"/><line x1="234" y1="23" x2="234" y2="167"/>
          <line x1="258" y1="23" x2="258" y2="167"/><line x1="282" y1="23" x2="282" y2="167"/>
          <line x1="306" y1="23" x2="306" y2="167"/>
          <!-- 水平線 -->
          <line x1="90" y1="47" x2="330" y2="47"/><line x1="90" y1="71" x2="330" y2="71"/>
          <line x1="90" y1="95" x2="330" y2="95"/><line x1="90" y1="119" x2="330" y2="119"/>
          <line x1="90" y1="143" x2="330" y2="143"/>
        </g>
        <!-- 水平導線在 y=95 -->
        <line x1="76" y1="95" x2="344" y2="95" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
        <!-- 電流方向向右箭頭 -->
        <line x1="186" y1="95" x2="230" y2="95" stroke="#dc2626" stroke-width="3"/>
        <polygon points="228,89 240,95 228,101" fill="#dc2626"/>
        <text x="278" y="88" font-size="12" font-weight="700" fill="#dc2626">電流方向</text>
        <!-- P 點：導線上方 2 格 (y = 95 - 48 = 47) -->
        <circle cx="210" cy="47" r="5" fill="#0f52ba"/>
        <text x="220" y="42" font-size="13" font-weight="700" fill="#0f52ba">P</text>
        <!-- Q 點：導線下方 2 格 (y = 95 + 48 = 143) -->
        <circle cx="210" cy="143" r="5" fill="#0f52ba"/>
        <text x="220" y="156" font-size="13" font-weight="700" fill="#0f52ba">Q</text>
        <!-- 距離標示 -->
        <text x="342" y="75" font-size="11" fill="#475569">P 距導線 2 格</text>
        <text x="342" y="125" font-size="11" fill="#475569">Q 距導線 2 格</text>
      </svg>
    `,
    options: [
      { label: "A", text: "強度相同，方向相同" },
      { label: "B", text: "強度相同，方向不同" },
      { label: "C", text: "強度不同，方向相同" },
      { label: "D", text: "強度不同，方向不同" }
    ],
    hints: [
      "觀念方向：載流長直導線周圍的磁場強度，主要受電流大小與「到導線的垂直距離」影響；請數數看 P、Q 兩點各距離導線幾格？",
      "關鍵線索：伸出右手比出「安培右手定則」（大拇指指向電流向右），比較四指在導線「上方（P）」與「下方（Q）」是指向穿出桌面還是穿入桌面。"
    ]
  },
  {
    id: "q6",
    order: 6,
    year: 113,
    questionNumber: 13,
    source: "113年國中教育會考 自然科 第13題",
    topic: "電磁感應與感應電流",
    tags: ["電磁感應", "冷次定律", "檢流計"],
    context: null,
    stem: "如圖(九)，將銅線製成的兩相同螺線形線圈，分別與相同的檢流計連接，另取兩個相同的磁鐵，一個 N 極向上，一個 N 極向下，放在離線圈上端高度 20 cm 處，由靜止自由掉落通過線圈，觀察磁鐵剛進入線圈時，甲、乙兩檢流計所測得的感應電流方向及大小，下列何者最合理？",
    diagramCaption: "圖(九) 示意圖（兩相同螺線管接檢流計；兩相同磁鐵皆距線圈上端 20 cm 由靜止落下）",
    diagramSvg: `
      <svg viewBox="0 0 420 195" class="question-svg" role="img" aria-label="圖九磁鐵自由落體通過螺線管電磁感應實驗圖">
        <rect x="0" y="0" width="420" height="195" rx="10" fill="#f8fafc"/>
        <!-- 左側裝置甲 -->
        <g transform="translate(30, 12)">
          <text x="72" y="12" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">甲組裝置</text>
          <!-- 磁鐵：N上 S下 -->
          <rect x="60" y="22" width="24" height="22" fill="#dc2626" stroke="#334155" stroke-width="1.2"/>
          <rect x="60" y="44" width="24" height="22" fill="#2563eb" stroke="#334155" stroke-width="1.2"/>
          <text x="72" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
          <text x="72" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">S</text>
          <!-- 高度標示 20 cm -->
          <line x1="42" y1="66" x2="42" y2="108" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="38" y1="66" x2="46" y2="66" stroke="#64748b" stroke-width="1.2"/>
          <line x1="38" y1="108" x2="46" y2="108" stroke="#64748b" stroke-width="1.2"/>
          <text x="19" y="91" text-anchor="middle" font-size="10" fill="#475569">20 cm</text>
          <!-- 下落箭頭 -->
          <line x1="72" y1="72" x2="72" y2="96" stroke="#475569" stroke-width="1.5"/>
          <polygon points="68,94 72,102 76,94" fill="#475569"/>
          <!-- 螺線管 -->
          <rect x="52" y="108" width="40" height="52" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
          <path d="M 52 116 Q 72 122 92 116 M 52 126 Q 72 132 92 126 M 52 136 Q 72 142 92 136 M 52 146 Q 72 152 92 146" fill="none" stroke="#b45309" stroke-width="2.2"/>
          <!-- 連接檢流計甲 -->
          <polyline points="92,116 122,116 122,126" fill="none" stroke="#334155" stroke-width="1.6"/>
          <polyline points="92,152 122,152 122,146" fill="none" stroke="#334155" stroke-width="1.6"/>
          <circle cx="122" cy="136" r="14" fill="#ffffff" stroke="#0f52ba" stroke-width="2"/>
          <text x="122" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#0f52ba">G</text>
          <text x="122" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">檢流計甲</text>
        </g>

        <!-- 分隔虛線 -->
        <line x1="210" y1="16" x2="210" y2="180" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>

        <!-- 右側裝置乙 -->
        <g transform="translate(230, 12)">
          <text x="72" y="12" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">乙組裝置</text>
          <!-- 磁鐵：S上 N下 -->
          <rect x="60" y="22" width="24" height="22" fill="#2563eb" stroke="#334155" stroke-width="1.2"/>
          <rect x="60" y="44" width="24" height="22" fill="#dc2626" stroke="#334155" stroke-width="1.2"/>
          <text x="72" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">S</text>
          <text x="72" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">N</text>
          <!-- 高度標示 20 cm -->
          <line x1="42" y1="66" x2="42" y2="108" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="38" y1="66" x2="46" y2="66" stroke="#64748b" stroke-width="1.2"/>
          <line x1="38" y1="108" x2="46" y2="108" stroke="#64748b" stroke-width="1.2"/>
          <text x="19" y="91" text-anchor="middle" font-size="10" fill="#475569">20 cm</text>
          <!-- 下落箭頭 -->
          <line x1="72" y1="72" x2="72" y2="96" stroke="#475569" stroke-width="1.5"/>
          <polygon points="68,94 72,102 76,94" fill="#475569"/>
          <!-- 螺線管 -->
          <rect x="52" y="108" width="40" height="52" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
          <path d="M 52 116 Q 72 122 92 116 M 52 126 Q 72 132 92 126 M 52 136 Q 72 142 92 136 M 52 146 Q 72 152 92 146" fill="none" stroke="#b45309" stroke-width="2.2"/>
          <!-- 連接檢流計乙 -->
          <polyline points="92,116 122,116 122,126" fill="none" stroke="#334155" stroke-width="1.6"/>
          <polyline points="92,152 122,152 122,146" fill="none" stroke="#334155" stroke-width="1.6"/>
          <circle cx="122" cy="136" r="14" fill="#ffffff" stroke="#0f52ba" stroke-width="2"/>
          <text x="122" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#0f52ba">G</text>
          <text x="122" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">檢流計乙</text>
        </g>
      </svg>
    `,
    options: [
      { label: "A", text: "兩者相同，甲遠大於乙" },
      { label: "B", text: "兩者相同，兩者大致相同" },
      { label: "C", text: "兩者不同，甲遠大於乙" },
      { label: "D", text: "兩者不同，兩者大致相同" }
    ],
    hints: [
      "觀念方向：把問題拆成兩部分思考——「方向」由磁鐵極性決定，「大小」由磁鐵進入線圈的速度（磁場變化快慢）決定。",
      "關鍵線索：兩磁鐵相同且都在 20 cm 高處「由靜止自由掉落」，剛進入線圈瞬間的速度是否相同？磁極相反時，線圈要抵抗磁場變化的方式會相同嗎？"
    ]
  }
];
