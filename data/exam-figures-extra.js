// 第 2、3、4 回學測自然科全真模擬試卷專屬向量圖表庫（共 15 張高精準內嵌 SVG）
window.EXAM_FIGURES = window.EXAM_FIGURES || {};
Object.assign(window.EXAM_FIGURES, {
  // ==================== 第 2 回圖表（fig-e2-g1 ~ fig-e2-g5） ====================
  "fig-e2-g1": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 235" role="img" aria-label="電動車再生煞車速度與回收電功率隨時間變化圖">
        <rect x="0" y="0" width="520" height="235" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="445" y2="35"/><line x1="65" y1="75" x2="445" y2="75"/>
          <line x1="65" y1="115" x2="445" y2="115"/><line x1="65" y1="155" x2="445" y2="155"/>
          <line x1="141" y1="35" x2="141" y2="195"/><line x1="217" y1="35" x2="217" y2="195"/>
          <line x1="293" y1="35" x2="293" y2="195"/><line x1="369" y1="35" x2="369" y2="195"/>
          <line x1="445" y1="35" x2="445" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="455" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="22" stroke="#2563eb" stroke-width="2"/>
        <line x1="445" y1="195" x2="445" y2="22" stroke="#0d9488" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#2563eb" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="700">車速 v (m/s)</text>
        <text x="502" y="115" font-size="11.5" fill="#0d9488" transform="rotate(90 502 115)" text-anchor="middle" font-weight="700">回充電功率 P (kW)</text>
        <text x="255" y="226" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">煞車時間 t (s)</text>
        <g font-size="10.5" fill="#2563eb" text-anchor="end">
          <text x="58" y="39">20</text><text x="58" y="79">15</text><text x="58" y="119">10</text><text x="58" y="159">5</text><text x="58" y="198">0</text>
        </g>
        <g font-size="10.5" fill="#0d9488" text-anchor="start">
          <text x="452" y="39">32</text><text x="452" y="79">24</text><text x="452" y="119">16</text><text x="452" y="159">8</text><text x="452" y="198">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="210">0</text><text x="141" y="210">2</text><text x="217" y="210">4</text><text x="293" y="210">6</text><text x="369" y="210">8</text><text x="445" y="210">10</text>
        </g>
        <!-- Speed line: 20 m/s -> 0 m/s over 10s -->
        <line x1="65" y1="35" x2="445" y2="195" stroke="#2563eb" stroke-width="3"/>
        <!-- Power line: peak 28.8 kW at t=0 -> 0 kW at t=10s (average 14.4 kW) -->
        <line x1="65" y1="51" x2="445" y2="195" stroke="#0d9488" stroke-width="2.8" stroke-dasharray="7 4"/>
        <circle cx="65" cy="35" r="4" fill="#2563eb"/>
        <circle cx="65" cy="51" r="4" fill="#0d9488"/>
        <rect x="242" y="38" width="192" height="50" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="252" y1="54" x2="278" y2="54" stroke="#2563eb" stroke-width="3"/><text x="284" y="58" font-size="11" fill="#0f172a">車速 v（20→0 m/s）</text>
        <line x1="252" y1="74" x2="278" y2="74" stroke="#0d9488" stroke-width="2.8" stroke-dasharray="6 3"/><text x="284" y="78" font-size="11" fill="#0f172a">瞬時回充功率（均 14.4 kW）</text>
      </svg>
      <figcaption>圖 E2-G1：質量 1500 kg 電動車再生煞車 10 秒過程之車速與電池瞬時回充功率變化圖</figcaption>
    </figure>
  `,

  "fig-e2-g2": `
    <figure class="exam-figure">
      <svg viewBox="0 0 500 245" role="img" aria-label="食醋以氫氧化鈉滴定之 pH 變化曲線圖">
        <rect x="0" y="0" width="500" height="245" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="30" x2="455" y2="30"/><line x1="65" y1="64" x2="455" y2="64"/>
          <line x1="65" y1="98" x2="455" y2="98"/><line x1="65" y1="132" x2="455" y2="132"/>
          <line x1="65" y1="166" x2="455" y2="166"/>
          <line x1="143" y1="30" x2="143" y2="200"/><line x1="221" y1="30" x2="221" y2="200"/>
          <line x1="299" y1="30" x2="299" y2="200"/><line x1="377" y1="30" x2="377" y2="200"/>
          <line x1="455" y1="30" x2="455" y2="200"/>
        </g>
        <!-- Indicator bands -->
        <rect x="65" y="76" width="390" height="24" fill="#fce7f3" fill-opacity="0.55"/>
        <text x="72" y="92" font-size="10" fill="#be185d" font-weight="700">酚酞變色區 (pH 8.2～10.0)</text>
        <rect x="65" y="144" width="390" height="16" fill="#fef3c7" fill-opacity="0.65"/>
        <text x="72" y="156" font-size="10" fill="#b45309" font-weight="700">甲基橙變色區 (pH 3.1～4.4)</text>
        <line x1="65" y1="200" x2="465" y2="200" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="200" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="20" y="115" font-size="12" fill="#0f172a" transform="rotate(-90 20 115)" text-anchor="middle" font-weight="600">溶液 pH 值</text>
        <text x="260" y="234" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">加入 0.10 M NaOH 體積 (mL)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="34">14</text><text x="58" y="68">11</text><text x="58" y="102">8</text><text x="58" y="136">5</text><text x="58" y="170">2</text><text x="58" y="203">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="215">0</text><text x="143" y="215">5</text><text x="221" y="215">10</text><text x="299" y="215">15</text><text x="377" y="215">20</text><text x="455" y="215">25</text>
        </g>
        <!-- Equivalence at 16.0 mL (x = 65 + 16/25*390 = 314.6), pH=8.7 (y=90) -->
        <path d="M 65 162 C 120 144, 210 138, 285 128 C 304 123, 312 108, 314.6 90 C 317 70, 325 56, 350 51 C 385 45, 425 43, 455 42" fill="none" stroke="#0d9488" stroke-width="3.2"/>
        <line x1="314.6" y1="90" x2="314.6" y2="200" stroke="#dc2626" stroke-dasharray="4 3" stroke-width="1.6"/>
        <circle cx="314.6" cy="90" r="4.5" fill="#dc2626"/>
        <text x="323" y="88" font-size="10.5" fill="#b91c1c" font-weight="700">當量點 (16.0 mL, pH 8.7)</text>
      </svg>
      <figcaption>圖 E2-G2：20.0 mL 稀釋 10 倍食醋水溶液以 0.10 M NaOH 標準液滴定之 pH 曲線</figcaption>
    </figure>
  `,

  "fig-e2-g3": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 235" role="img" aria-label="捕蠅草觸發計數與不同光質下氣孔開度曲線圖">
        <rect x="0" y="0" width="520" height="235" fill="#ffffff" rx="8"/>
        <!-- Left panel: Venus flytrap action potentials -->
        <text x="132" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(甲) 20 秒內感覺毛觸發與反應</text>
        <rect x="20" y="34" width="225" height="170" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="35" y1="155" x2="232" y2="155" stroke="#0f172a" stroke-width="1.5"/>
        <!-- 5 spikes -->
        <polyline points="35,155 55,155 60,72 65,155 88,155 93,72 98,155 125,155 130,72 135,155 158,155 163,72 168,155 192,155 197,72 202,155 232,155" fill="none" stroke="#16a34a" stroke-width="2.2"/>
        <text x="60" y="64" font-size="9.5" fill="#475569" text-anchor="middle">1次(無閉)</text>
        <text x="102" y="54" font-size="9.5" fill="#dc2626" text-anchor="middle" font-weight="700">2次→快速閉合</text>
        <text x="197" y="64" font-size="9.5" fill="#1d4ed8" text-anchor="middle" font-weight="700">5次→分泌酵素</text>
        <text x="132" y="182" font-size="10.5" fill="#475569" text-anchor="middle">時間歷程（間隔皆 &lt; 20 秒）</text>
        <!-- Right panel: Stomatal aperture -->
        <text x="385" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(乙) 不同光照下氣孔開度變化</text>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="295" y1="45" x2="495" y2="45"/><line x1="295" y1="85" x2="495" y2="85"/>
          <line x1="295" y1="125" x2="495" y2="125"/><line x1="295" y1="165" x2="495" y2="165"/>
        </g>
        <line x1="295" y1="185" x2="500" y2="185" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="295" y1="185" x2="295" y2="35" stroke="#0f172a" stroke-width="1.8"/>
        <g font-size="9.5" fill="#475569" text-anchor="end">
          <text x="290" y="49">8</text><text x="290" y="89">6</text><text x="290" y="129">4</text><text x="290" y="169">2</text><text x="290" y="188">0</text>
        </g>
        <text x="266" y="112" font-size="10" fill="#0f172a" transform="rotate(-90 266 112)" text-anchor="middle" font-weight="600">開度 (μm)</text>
        <text x="395" y="216" font-size="10.5" fill="#0f172a" text-anchor="middle" font-weight="600">光照處理時間 (min)</text>
        <g font-size="9.5" fill="#475569" text-anchor="middle">
          <text x="295" y="199">0</text><text x="362" y="199">20</text><text x="428" y="199">40</text><text x="495" y="199">60</text>
        </g>
        <!-- Blue light: 1 -> 8.0 -->
        <polyline points="295,165 362,100 428,60 495,45" fill="none" stroke="#2563eb" stroke-width="2.8"/>
        <text x="468" y="41" font-size="10" fill="#2563eb" font-weight="700">藍光 (8.0)</text>
        <!-- Red light: 1 -> 4.5 -->
        <polyline points="295,165 362,138 428,118 495,115" fill="none" stroke="#dc2626" stroke-width="2.6"/>
        <text x="468" y="110" font-size="10" fill="#dc2626" font-weight="700">紅光 (4.5)</text>
        <!-- Dark: 1.0 -->
        <polyline points="295,165 362,165 428,165 495,165" fill="none" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="468" y="178" font-size="10" fill="#475569" font-weight="700">黑暗 (1.0)</text>
      </svg>
      <figcaption>圖 E2-G3：(甲) 捕蠅草動作電位計數反應示意；(乙) 植物葉片於藍光、紅光與黑暗下氣孔開度變化</figcaption>
    </figure>
  `,

  "fig-e2-g4": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 225" role="img" aria-label="臺灣東部東傾沉積岩層與逆斷層地質剖面圖">
        <rect x="0" y="0" width="520" height="225" fill="#ffffff" rx="8"/>
        <text x="42" y="24" font-size="12" fill="#0f172a" font-weight="700">西 (W)</text>
        <text x="478" y="24" font-size="12" fill="#0f172a" text-anchor="end" font-weight="700">東 (E)</text>
        <!-- Ground surface -->
        <line x1="35" y1="65" x2="265" y2="65" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="265" y1="65" x2="295" y2="42" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="295" y1="42" x2="485" y2="42" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Left footwall dipping east 30 deg -->
        <polygon points="35,65 180,65 248,105 35,105" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
        <polygon points="35,105 248,105 225,148 35,148" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
        <polygon points="35,148 225,148 200,192 35,192" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
        <!-- Right hanging wall uplifted along east-dipping reverse fault -->
        <polygon points="295,42 485,42 485,82 260,82" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
        <polygon points="260,82 485,82 485,126 235,126" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
        <polygon points="235,126 485,126 485,192 200,192" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
        <!-- East-dipping bedding lines (dipping right/east) -->
        <g stroke="#334155" stroke-width="1.2" stroke-dasharray="4 3">
          <line x1="70" y1="65" x2="150" y2="112"/>
          <line x1="340" y1="42" x2="425" y2="92"/>
        </g>
        <!-- Reverse Fault line (dipping east) -->
        <line x1="278" y1="36" x2="195" y2="200" stroke="#dc2626" stroke-width="3.2"/>
        <!-- Fault arrows: hanging wall (right) moving UP -->
        <line x1="262" y1="95" x2="278" y2="62" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="280,58 272,66 282,69" fill="#dc2626"/>
        <line x1="226" y1="108" x2="210" y2="140" stroke="#dc2626" stroke-width="2.4"/>
        <polygon points="208,144 216,136 206,133" fill="#dc2626"/>
        <!-- Labels -->
        <text x="105" y="90" font-size="11" fill="#78350f" font-weight="700">砂岩層（較年輕）</text>
        <text x="105" y="132" font-size="11" fill="#1e3a8a" font-weight="700">頁岩層</text>
        <text x="105" y="176" font-size="11" fill="#334155" font-weight="700">石灰岩層（較老）</text>
        <text x="385" y="66" font-size="11" fill="#78350f" font-weight="700">東側上盤（抬升）</text>
        <text x="305" y="168" font-size="11" fill="#dc2626" font-weight="700">東傾逆斷層（傾角約 60°）</text>
        <text x="260" y="216" font-size="10.5" fill="#475569" text-anchor="middle">外海平均水深 D = 4000 m，震央距東岸 180 km</text>
      </svg>
      <figcaption>圖 E2-G4：臺灣東部東西向地質剖面示意圖（呈現東傾沉積岩層與逆斷層上盤相對抬升）</figcaption>
    </figure>
  `,

  "fig-e2-g5": `
    <figure class="exam-figure">
      <svg viewBox="0 0 540 245" role="img" aria-label="1980至2025年北極氣溫距平與永凍土甲烷釋放量趨勢圖">
        <rect x="0" y="0" width="540" height="245" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="465" y2="35"/><line x1="65" y1="75" x2="465" y2="75"/>
          <line x1="65" y1="115" x2="465" y2="115"/><line x1="65" y1="155" x2="465" y2="155"/>
        </g>
        <line x1="65" y1="195" x2="465" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="24" stroke="#dc2626" stroke-width="2"/>
        <line x1="465" y1="195" x2="465" y2="24" stroke="#7c3aed" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#dc2626" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="700">北極氣溫距平 (°C)</text>
        <text x="522" y="115" font-size="11.5" fill="#7c3aed" transform="rotate(90 522 115)" text-anchor="middle" font-weight="700">年甲烷釋放量 (Mt/yr)</text>
        <g font-size="10.5" fill="#dc2626" text-anchor="end">
          <text x="58" y="39">+3.0</text><text x="58" y="79">+2.25</text><text x="58" y="119">+1.5</text><text x="58" y="159">+0.75</text><text x="58" y="198">0.0</text>
        </g>
        <g font-size="10.5" fill="#7c3aed" text-anchor="start">
          <text x="472" y="39">40</text><text x="472" y="79">30</text><text x="472" y="119">20</text><text x="472" y="159">10</text><text x="472" y="198">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">1980</text><text x="154" y="211">1990</text><text x="243" y="211">2000</text><text x="332" y="211">2010</text><text x="421" y="211">2020</text><text x="465" y="211">2025</text>
        </g>
        <text x="265" y="234" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">觀測年份（西元）</text>
        <!-- Temp anomaly: +0.2 (y=184) -> +2.6 (y=56) -->
        <polyline points="65,184 154,162 243,136 332,102 421,70 465,56" fill="none" stroke="#dc2626" stroke-width="3"/>
        <!-- Methane flux: 15 (y=135) -> 36 (y=51) -->
        <polyline points="65,135 154,126 243,112 332,91 421,64 465,51" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="7 4"/>
        <circle cx="65" cy="184" r="3.5" fill="#dc2626"/><circle cx="465" cy="56" r="3.5" fill="#dc2626"/>
        <circle cx="65" cy="135" r="3.5" fill="#7c3aed"/><circle cx="465" cy="51" r="3.5" fill="#7c3aed"/>
        <rect x="82" y="34" width="196" height="48" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="92" y1="50" x2="118" y2="50" stroke="#dc2626" stroke-width="3"/><text x="124" y="54" font-size="10.5" fill="#0f172a">氣溫距平（+0.2→+2.6°C）</text>
        <line x1="92" y1="70" x2="118" y2="70" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6 3"/><text x="124" y="74" font-size="10.5" fill="#0f172a">甲烷釋放（15→36 Mt/yr）</text>
      </svg>
      <figcaption>圖 E2-G5：1980～2025 年北極地區年均溫距平與永凍土甲烷年釋放量趨勢圖</figcaption>
    </figure>
  `,

  // ==================== 第 3 回圖表（fig-e3-g1 ~ fig-e3-g5） ====================
  "fig-e3-g1": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 230" role="img" aria-label="太陽黑子11年週期與極光氧原子能階躍遷示意圖">
        <rect x="0" y="0" width="530" height="230" fill="#ffffff" rx="8"/>
        <!-- Left: Sunspot cycle -->
        <text x="150" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(甲) 太陽黑子數 11 年週期</text>
        <line x1="42" y1="185" x2="268" y2="185" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="42" y1="185" x2="42" y2="38" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M 42 178 Q 68 175, 92 75 Q 116 175, 148 180 Q 178 175, 206 58 Q 235 120, 260 160" fill="none" stroke="#d97706" stroke-width="3"/>
        <circle cx="92" cy="75" r="4" fill="#b45309"/><text x="92" y="65" font-size="10" fill="#b45309" text-anchor="middle" font-weight="700">2014 極大期</text>
        <circle cx="206" cy="58" r="4" fill="#dc2626"/><text x="206" y="48" font-size="10" fill="#dc2626" text-anchor="middle" font-weight="700">2025 極大期</text>
        <g font-size="9.5" fill="#475569" text-anchor="middle">
          <text x="42" y="200">2009</text><text x="92" y="200">2014</text><text x="148" y="200">2019</text><text x="206" y="200">2025</text>
        </g>
        <text x="152" y="218" font-size="10.5" fill="#0f172a" text-anchor="middle" font-weight="600">觀測年份</text>
        <!-- Right: Oxygen energy levels -->
        <text x="408" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(乙) 極光氧原子能階躍遷</text>
        <rect x="295" y="36" width="220" height="172" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="320" y1="62" x2="490" y2="62" stroke="#0f172a" stroke-width="2.8"/><text x="494" y="66" font-size="10" fill="#0f172a" font-weight="700">E₃</text>
        <line x1="320" y1="122" x2="490" y2="122" stroke="#0f172a" stroke-width="2.8"/><text x="494" y="126" font-size="10" fill="#0f172a" font-weight="700">E₂</text>
        <line x1="320" y1="180" x2="490" y2="180" stroke="#0f172a" stroke-width="2.8"/><text x="494" y="184" font-size="10" fill="#0f172a" font-weight="700">E₁(基態)</text>
        <!-- Green transition E3 -> E2: 557.7 nm (2.22 eV) -->
        <line x1="365" y1="66" x2="365" y2="117" stroke="#16a34a" stroke-width="3"/>
        <polygon points="365,121 360,113 370,113" fill="#16a34a"/>
        <text x="373" y="90" font-size="10.5" fill="#15803d" font-weight="700">綠光 557.7 nm</text>
        <text x="373" y="104" font-size="9.5" fill="#15803d">(約 2.22 eV)</text>
        <!-- Red transition E2 -> E1: 630.0 nm (1.97 eV) -->
        <line x1="365" y1="126" x2="365" y2="175" stroke="#dc2626" stroke-width="3"/>
        <polygon points="365,179 360,171 370,171" fill="#dc2626"/>
        <text x="373" y="150" font-size="10.5" fill="#b91c1c" font-weight="700">紅光 630.0 nm</text>
        <text x="373" y="164" font-size="9.5" fill="#b91c1c">(約 1.97 eV)</text>
      </svg>
      <figcaption>圖 E3-G1：(甲) 太陽黑子數 11 年週期變化；(乙) 高空氧原子激發態躍遷產生綠光與紅光極光示意圖</figcaption>
    </figure>
  `,

  "fig-e3-g2": `
    <figure class="exam-figure">
      <svg viewBox="0 0 500 240" role="img" aria-label="不同溫度下維生素C殘留率隨加熱時間變化圖">
        <rect x="0" y="0" width="500" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="385" y2="35"/><line x1="65" y1="75" x2="385" y2="75"/>
          <line x1="65" y1="115" x2="385" y2="115"/><line x1="65" y1="155" x2="385" y2="155"/>
          <line x1="172" y1="35" x2="172" y2="195"/><line x1="278" y1="35" x2="278" y2="195"/><line x1="385" y1="35" x2="385" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="395" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">維生素 C 殘留率 (%)</text>
        <text x="225" y="230" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">加熱處理時間 (min)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="39">100</text><text x="58" y="79">75</text><text x="58" y="119">50</text><text x="58" y="159">25</text><text x="58" y="198">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">0</text><text x="172" y="211">10</text><text x="278" y="211">20</text><text x="385" y="211">30</text>
        </g>
        <!-- 25°C: 100 -> 98 -->
        <polyline points="65,35 172,36 278,37 385,38.2" fill="none" stroke="#16a34a" stroke-width="3"/>
        <!-- 60°C: 100 -> 88 -> 78 -> 70 -->
        <polyline points="65,35 172,54 278,70 385,83" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <!-- 100°C: 100 -> 65 (y=91) -> 44 (y=124.6) -> 30 (y=147) -->
        <polyline points="65,35 172,91 278,125 385,147" fill="none" stroke="#dc2626" stroke-width="3.2"/>
        <circle cx="172" cy="91" r="4" fill="#dc2626"/><text x="178" y="106" font-size="10" fill="#b91c1c" font-weight="700">65%</text>
        <circle cx="385" cy="147" r="4" fill="#dc2626"/><text x="372" y="164" font-size="10" fill="#b91c1c" font-weight="700">30%</text>
        <rect x="402" y="42" width="90" height="86" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="410" y1="60" x2="432" y2="60" stroke="#16a34a" stroke-width="3"/><text x="438" y="64" font-size="10.5" fill="#0f172a">25°C</text>
        <line x1="410" y1="84" x2="432" y2="84" stroke="#f59e0b" stroke-width="3"/><text x="438" y="88" font-size="10.5" fill="#0f172a">60°C</text>
        <line x1="410" y1="108" x2="432" y2="108" stroke="#dc2626" stroke-width="3"/><text x="438" y="112" font-size="10.5" fill="#0f172a">100°C</text>
      </svg>
      <figcaption>圖 E3-G2：不同水浴烹調溫度下，新鮮果汁中維生素 C 殘留率隨加熱時間之變化曲線</figcaption>
    </figure>
  `,

  "fig-e3-g3": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 245" role="img" aria-label="噬菌體與抗生素處理下抗藥菌族群生長曲線圖">
        <rect x="0" y="0" width="530" height="245" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="68" y1="35" x2="368" y2="35"/><line x1="68" y1="75" x2="368" y2="75"/>
          <line x1="68" y1="115" x2="368" y2="115"/><line x1="68" y1="155" x2="368" y2="155"/>
          <line x1="168" y1="35" x2="168" y2="195"/><line x1="268" y1="35" x2="268" y2="195"/><line x1="368" y1="35" x2="368" y2="195"/>
        </g>
        <line x1="68" y1="195" x2="376" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="68" y1="195" x2="68" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">菌數 log₁₀(CFU/mL)</text>
        <text x="218" y="232" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">培養時間 (小時)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="61" y="39">10</text><text x="61" y="79">8</text><text x="61" y="119">6</text><text x="61" y="159">4</text><text x="61" y="198">2</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="68" y="211">0</text><text x="168" y="211">8</text><text x="268" y="211">16</text><text x="368" y="211">24</text>
        </g>
        <!-- Control: 6 -> 9 (y=115 -> 55) -->
        <polyline points="68,115 168,72 268,57 368,55" fill="none" stroke="#64748b" stroke-width="2.6"/>
        <!-- Antibiotic only: 6 -> 9 -->
        <polyline points="68,115 168,75 268,61 368,59" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="6 3"/>
        <!-- Phage only: 6 -> 4 (y=155) -> 6.2 -> 7 (y=95) rebound -->
        <polyline points="68,115 168,155 268,112 368,95" fill="none" stroke="#2563eb" stroke-width="3"/>
        <!-- Combined: 6 -> 3.5 -> 2.3 -> 2 (y=195) -->
        <polyline points="68,115 168,162 268,186 368,193" fill="none" stroke="#16a34a" stroke-width="3.2"/>
        <rect x="384" y="38" width="138" height="114" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <g font-size="10.5" fill="#0f172a">
          <line x1="392" y1="56" x2="414" y2="56" stroke="#64748b" stroke-width="2.6"/><text x="420" y="60">未處理對照組</text>
          <line x1="392" y1="80" x2="414" y2="80" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="5 3"/><text x="420" y="84">單獨抗生素組</text>
          <line x1="392" y1="104" x2="414" y2="104" stroke="#2563eb" stroke-width="3"/><text x="420" y="108">單獨噬菌體組</text>
          <line x1="392" y1="128" x2="414" y2="128" stroke="#16a34a" stroke-width="3.2"/><text x="420" y="132" font-weight="700">噬菌體＋抗生素</text>
        </g>
      </svg>
      <figcaption>圖 E3-G3：四組處理條件下，多重抗藥性金黃色葡萄球菌於 24 小時內之活菌數（對數值）變化</figcaption>
    </figure>
  `,

  "fig-e3-g4": `
    <figure class="exam-figure">
      <svg viewBox="0 0 480 240" role="img" aria-label="梅雨鋒面高空探空氣溫與露點垂直剖面圖">
        <rect x="0" y="0" width="480" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="425" y2="35"/><line x1="65" y1="88" x2="425" y2="88"/>
          <line x1="65" y1="142" x2="425" y2="142"/>
          <line x1="155" y1="35" x2="155" y2="195"/><line x1="245" y1="35" x2="245" y2="195"/><line x1="335" y1="35" x2="335" y2="195"/><line x1="425" y1="35" x2="425" y2="195"/>
        </g>
        <!-- Saturated cloud band 1~4 km -->
        <rect x="65" y="88" width="360" height="80" fill="#dbeafe" fill-opacity="0.5"/>
        <text x="80" y="132" font-size="10.5" fill="#1d4ed8" font-weight="700">1～4 km 氣溫≈露點（深厚飽和雲層）</text>
        <line x1="65" y1="195" x2="435" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="22" stroke="#0f172a" stroke-width="2"/>
        <text x="20" y="115" font-size="12" fill="#0f172a" transform="rotate(-90 20 115)" text-anchor="middle" font-weight="600">高度 (km)</text>
        <text x="245" y="230" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">溫度 (°C)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="39">6</text><text x="58" y="92">4</text><text x="58" y="146">2</text><text x="58" y="198">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">-10</text><text x="155" y="211">0</text><text x="245" y="211">10</text><text x="335" y="211">20</text><text x="425" y="211">30</text>
        </g>
        <!-- x = 65 + (T+10)/40 * 360 -->
        <!-- Temp: (0km, 26->389), (1km, 21->344), (2km, 16->299), (4km, 4->191), (6km, -8->83) -->
        <polyline points="389,195 344,168 299,142 191,88 83,35" fill="none" stroke="#dc2626" stroke-width="3.2"/>
        <!-- Dew point: (0km, 24->371), (1km, 20.5->339), (2km, 15.8->297), (4km, 3.8->189), (6km, -15->65) -->
        <polyline points="371,195 339,168 297,142 189,88 68,35" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-dasharray="6 3"/>
        <rect x="285" y="34" width="136" height="46" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="295" y1="49" x2="320" y2="49" stroke="#dc2626" stroke-width="3"/><text x="326" y="53" font-size="10.5" fill="#0f172a">探空氣溫曲線</text>
        <line x1="295" y1="68" x2="320" y2="68" stroke="#2563eb" stroke-width="2.8" stroke-dasharray="5 3"/><text x="326" y="72" font-size="10.5" fill="#0f172a">露點溫度曲線</text>
      </svg>
      <figcaption>圖 E3-G4：梅雨滯留鋒影響期間，臺灣西部探空氣球實測之氣溫與露點垂直剖面圖</figcaption>
    </figure>
  `,

  "fig-e3-g5": `
    <figure class="exam-figure">
      <svg viewBox="0 0 510 240" role="img" aria-label="離岸風力發電機輸出電功率與風速特性曲線圖">
        <rect x="0" y="0" width="510" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="465" y2="35"/><line x1="65" y1="75" x2="465" y2="75"/>
          <line x1="65" y1="115" x2="465" y2="115"/><line x1="65" y1="155" x2="465" y2="155"/>
          <line x1="131.7" y1="35" x2="131.7" y2="195"/><line x1="198.3" y1="35" x2="198.3" y2="195"/>
          <line x1="265" y1="35" x2="265" y2="195"/><line x1="331.7" y1="35" x2="331.7" y2="195"/>
          <line x1="398.3" y1="35" x2="398.3" y2="195"/><line x1="465" y1="35" x2="465" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="475" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">輸出電功率 P (MW)</text>
        <text x="265" y="230" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">風速 v (m/s)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="39">8.0</text><text x="58" y="79">6.0</text><text x="58" y="119">4.0</text><text x="58" y="159">2.0</text><text x="58" y="198">0.0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">0</text><text x="131.7" y="211">5</text><text x="198.3" y="211">10</text><text x="265" y="211">15</text><text x="331.7" y="211">20</text><text x="398.3" y="211">25</text><text x="465" y="211">30</text>
        </g>
        <!-- x = 65 + v/30 * 400; y = 195 - P/8 * 160 -->
        <!-- cut-in v=4 (x=118.3), v=6 (x=145, P=1.0 -> y=175), v=9 (x=185, P=3.375 -> y=127.5), v=12 (x=225, P=8.0 -> y=35), v=25 (x=398.3, P=8 -> drop to 0) -->
        <path d="M 65 195 L 118.3 195 Q 165 186, 225 35 L 398.3 35 L 398.3 195 L 465 195" fill="none" stroke="#0284c7" stroke-width="3.2"/>
        <circle cx="145" cy="175" r="4" fill="#0369a1"/><text x="160" y="172" font-size="10" fill="#0369a1" font-weight="700">(6 m/s, 1.0 MW)</text>
        <circle cx="225" cy="35" r="4" fill="#0d9488"/><text x="233" y="50" font-size="10" fill="#0f766e" font-weight="700">額定 (12 m/s, 8.0 MW)</text>
        <circle cx="398.3" cy="35" r="4" fill="#dc2626"/><text x="404" y="54" font-size="10" fill="#dc2626" font-weight="700">25 m/s 切出停機</text>
      </svg>
      <figcaption>圖 E3-G5：單支 8.0 MW 離岸風力發電機在不同風速下之輸出電功率特性曲線</figcaption>
    </figure>
  `,

  // ==================== 第 4 回圖表（fig-e4-g1 ~ fig-e4-g5） ====================
  "fig-e4-g1": `
    <figure class="exam-figure">
      <svg viewBox="0 0 510 235" role="img" aria-label="醫用X光管輻射強度對波長光譜圖">
        <rect x="0" y="0" width="510" height="235" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="465" y2="35"/><line x1="65" y1="90" x2="465" y2="90"/><line x1="65" y1="145" x2="465" y2="145"/>
          <line x1="145" y1="35" x2="145" y2="195"/><line x1="225" y1="35" x2="225" y2="195"/>
          <line x1="305" y1="35" x2="305" y2="195"/><line x1="385" y1="35" x2="385" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="475" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">X 光相對強度</text>
        <text x="265" y="226" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">X 光波長 λ (nm)</text>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="210">0.00</text><text x="145" y="210">0.02</text><text x="225" y="210">0.04</text><text x="305" y="210">0.06</text><text x="385" y="210">0.08</text><text x="465" y="210">0.10</text>
        </g>
        <!-- Continuous + characteristic peaks starting at lambda_min = 0.020 nm (x=145) -->
        <path d="M 145 195 Q 175 110, 215 112 L 222 40 L 228 114 Q 252 118, 266 122 L 272 68 L 278 128 Q 345 158, 460 186" fill="none" stroke="#2563eb" stroke-width="3"/>
        <circle cx="145" cy="195" r="4.5" fill="#dc2626"/>
        <text x="145" y="182" font-size="10.5" fill="#b91c1c" text-anchor="middle" font-weight="700">λmin = 0.020 nm</text>
        <text x="255" y="46" font-size="10.5" fill="#1d4ed8" font-weight="700">靶材特徵 X 光尖峰</text>
        <text x="365" y="148" font-size="10.5" fill="#475569" font-weight="600">連續煞車輻射譜</text>
        <text x="365" y="164" font-size="10" fill="#475569">（加速電壓 V = 62 kV）</text>
      </svg>
      <figcaption>圖 E4-G1：加速電壓 62 kV 下醫用 X 光管發出之輻射光譜（含最短波長 λmin 與金屬靶材特徵峰）</figcaption>
    </figure>
  `,

  "fig-e4-g2": `
    <figure class="exam-figure">
      <svg viewBox="0 0 510 240" role="img" aria-label="MOF-303 與傳統矽膠在不同相對濕度下之吸水等溫線圖">
        <rect x="0" y="0" width="510" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="395" y2="35"/><line x1="65" y1="75" x2="395" y2="75"/>
          <line x1="65" y1="115" x2="395" y2="115"/><line x1="65" y1="155" x2="395" y2="155"/>
          <line x1="147.5" y1="35" x2="147.5" y2="195"/><line x1="230" y1="35" x2="230" y2="195"/>
          <line x1="312.5" y1="35" x2="312.5" y2="195"/><line x1="395" y1="35" x2="395" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="405" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">平衡吸水量 (g 水 / g 材料)</text>
        <text x="230" y="230" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">空氣相對濕度 RH (%)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="39">0.40</text><text x="58" y="79">0.30</text><text x="58" y="119">0.20</text><text x="58" y="159">0.10</text><text x="58" y="198">0.00</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">0</text><text x="147.5" y="211">20</text><text x="230" y="211">40</text><text x="312.5" y="211">60</text><text x="395" y="211">80</text>
        </g>
        <!-- MOF-303 (25°C): steep step at RH 10-20% up to 0.36 (y=51) -> 0.40 -->
        <path d="M 65 195 L 106 187 C 118 175, 125 66, 147.5 51 L 230 43 L 395 39" fill="none" stroke="#0d9488" stroke-width="3.2"/>
        <!-- Silica gel (25°C): linear slow rise 0.08 at RH 20% (y=163) -> 0.30 at RH 80% -->
        <polyline points="65,195 147.5,163 230,131 312.5,99 395,75" fill="none" stroke="#f59e0b" stroke-width="2.8" stroke-dasharray="6 3"/>
        <circle cx="147.5" cy="51" r="4" fill="#0d9488"/><text x="155" y="64" font-size="10" fill="#0f766e" font-weight="700">0.36 g/g</text>
        <circle cx="147.5" cy="163" r="4" fill="#d97706"/><text x="155" y="176" font-size="10" fill="#b45309" font-weight="700">0.08 g/g</text>
        <rect x="410" y="48" width="94" height="66" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="418" y1="68" x2="438" y2="68" stroke="#0d9488" stroke-width="3"/><text x="443" y="72" font-size="10" fill="#0f172a" font-weight="700">MOF-303</text>
        <line x1="418" y1="94" x2="438" y2="94" stroke="#f59e0b" stroke-width="2.8" stroke-dasharray="5 3"/><text x="443" y="98" font-size="10" fill="#0f172a">傳統矽膠</text>
      </svg>
      <figcaption>圖 E4-G2：25°C 下 MOF-303 多孔材料與傳統矽膠隨空氣相對濕度變化之吸水等溫線</figcaption>
    </figure>
  `,

  "fig-e4-g3": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 230" role="img" aria-label="臺灣櫻花鉤吻鮭支序演化樹與七家灣溪夏季水溫趨勢圖">
        <rect x="0" y="0" width="530" height="230" fill="#ffffff" rx="8"/>
        <!-- Left: Cladogram -->
        <text x="145" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(甲) 鮭科魚類分子支序圖</text>
        <line x1="125" y1="205" x2="125" y2="180" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="125" y1="180" x2="36" y2="54" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="125" y1="180" x2="180" y2="138" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="180" y1="138" x2="96" y2="54" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="180" y1="138" x2="212" y2="104" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="212" y1="104" x2="156" y2="54" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="212" y1="104" x2="240" y2="78" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="240" y1="78" x2="212" y2="54" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="240" y1="78" x2="268" y2="54" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="240" cy="78" r="4" fill="#2563eb"/>
        <g font-size="9.5" fill="#0f172a" text-anchor="middle" font-weight="700">
          <text x="36" y="44">大西洋鮭</text><text x="96" y="44">虹鱒</text><text x="156" y="44">白鮭</text>
          <text x="206" y="44" fill="#1d4ed8">日本櫻鮭</text><text x="266" y="44" fill="#dc2626">櫻花鉤吻鮭</text>
        </g>
        <!-- Right: Creek summer temperature -->
        <text x="410" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(乙) 七家灣溪夏季均溫</text>
        <line x1="315" y1="190" x2="508" y2="190" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="315" y1="190" x2="315" y2="40" stroke="#0f172a" stroke-width="1.8"/>
        <!-- 17°C survival threshold line (14°C=190, 19°C=40 -> 30px/deg; 17°C=100) -->
        <line x1="315" y1="100" x2="505" y2="100" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="322" y="94" font-size="9.5" fill="#dc2626" font-weight="700">生存上限警戒線 17.0°C</text>
        <g font-size="9.5" fill="#475569" text-anchor="end">
          <text x="310" y="44">19°C</text><text x="310" y="104">17°C</text><text x="310" y="164">15°C</text>
        </g>
        <g font-size="9.5" fill="#475569" text-anchor="middle">
          <text x="315" y="205">1970</text><text x="380" y="205">1990</text><text x="445" y="205">2010</text><text x="502" y="205">2025</text>
        </g>
        <!-- 1970:15.0 (160) -> 2025:17.8 (76) -->
        <polyline points="315,160 350,152 380,140 412,126 445,108 475,90 502,76" fill="none" stroke="#0284c7" stroke-width="3"/>
        <circle cx="315" cy="160" r="3.5" fill="#0284c7"/><circle cx="502" cy="76" r="3.5" fill="#dc2626"/>
        <text x="485" y="68" font-size="9.5" fill="#b91c1c" font-weight="700">17.8°C</text>
      </svg>
      <figcaption>圖 E4-G3：(甲) 臺灣櫻花鉤吻鮭與近緣鮭魚支序演化樹；(乙) 1970～2025 年七家灣溪夏季水溫變化</figcaption>
    </figure>
  `,

  "fig-e4-g4": `
    <figure class="exam-figure">
      <svg viewBox="0 0 510 235" role="img" aria-label="系外行星凌日法母恆星相對亮度光變曲線圖">
        <rect x="0" y="0" width="510" height="235" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="75" y1="45" x2="475" y2="45"/><line x1="75" y1="95" x2="475" y2="95"/>
          <line x1="75" y1="145" x2="475" y2="145"/><line x1="75" y1="195" x2="475" y2="195"/>
        </g>
        <line x1="75" y1="195" x2="482" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="75" y1="195" x2="75" y2="25" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="112" font-size="11" fill="#0f172a" transform="rotate(-90 18 112)" text-anchor="middle" font-weight="600">恆星相對亮度</text>
        <text x="275" y="226" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">觀測時間（天）</text>
        <g font-size="10" fill="#475569" text-anchor="end">
          <text x="68" y="49">1.0000</text><text x="68" y="99">0.9950</text><text x="68" y="149">0.9900</text><text x="68" y="198">0.9850</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="75" y="210">0</text><text x="155" y="210">2</text><text x="235" y="210">4</text><text x="315" y="210">6</text><text x="395" y="210">8</text><text x="475" y="210">10</text>
        </g>
        <!-- Two transit dips at t=2.0 (x=155) and t=6.0 (x=315), depth 1% to 0.9900 (y=145) -->
        <polyline points="75,45 140,45 147,145 163,145 170,45 300,45 307,145 323,145 330,45 460,45 467,145 475,145" fill="none" stroke="#2563eb" stroke-width="3"/>
        <!-- Period arrow -->
        <line x1="155" y1="168" x2="315" y2="168" stroke="#dc2626" stroke-width="2"/>
        <text x="235" y="162" font-size="10.5" fill="#b91c1c" text-anchor="middle" font-weight="700">公轉週期 T = 4.0 天</text>
        <text x="235" y="110" font-size="10.5" fill="#1d4ed8" text-anchor="middle" font-weight="700">凌日亮度下降 ΔI/I = 1.0%</text>
      </svg>
      <figcaption>圖 E4-G4：太空望遠鏡觀測某類太陽恆星（R* = 7.0 × 10⁵ km）受系外行星凌日遮掩之光變曲線</figcaption>
    </figure>
  `,

  "fig-e4-g5": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 235" role="img" aria-label="水域食物鏈微塑膠生物放大與PETase酵素降解速率圖">
        <rect x="0" y="0" width="530" height="235" fill="#ffffff" rx="8"/>
        <!-- Left: Biomagnification -->
        <text x="140" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(甲) 各營養階層微塑膠濃度 (顆/g)</text>
        <line x1="35" y1="190" x2="255" y2="190" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="46" y="185" width="38" height="5" fill="#93c5fd"/><text x="65" y="180" font-size="9.5" fill="#1e3a8a" text-anchor="middle" font-weight="700">0.5</text>
        <rect x="100" y="176" width="38" height="14" fill="#60a5fa"/><text x="119" y="171" font-size="9.5" fill="#1e3a8a" text-anchor="middle" font-weight="700">4.0</text>
        <rect x="154" y="142" width="38" height="48" fill="#2563eb"/><text x="173" y="136" font-size="9.5" fill="#1e3a8a" text-anchor="middle" font-weight="700">28</text>
        <rect x="208" y="45" width="38" height="145" fill="#1e3a8a"/><text x="227" y="39" font-size="10" fill="#dc2626" text-anchor="middle" font-weight="800">168</text>
        <g font-size="9.5" fill="#334155" text-anchor="middle">
          <text x="65" y="206">浮游植物</text><text x="119" y="206">浮游動物</text><text x="173" y="206">小型魚</text><text x="227" y="206">掠食魚</text>
        </g>
        <!-- Right: PETase rate vs temp -->
        <text x="405" y="22" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">(乙) PETase 酵素相對降解速率</text>
        <line x1="300" y1="190" x2="508" y2="190" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="320" y="130" width="44" height="60" fill="#14b8a6"/><text x="342" y="124" font-size="10" fill="#0f766e" text-anchor="middle" font-weight="700">40%</text>
        <rect x="386" y="48" width="44" height="142" fill="#0d9488"/><text x="408" y="42" font-size="10.5" fill="#0f766e" text-anchor="middle" font-weight="800">100%</text>
        <rect x="452" y="178" width="44" height="12" fill="#ef4444"/><text x="474" y="172" font-size="10" fill="#b91c1c" text-anchor="middle" font-weight="700">8%</text>
        <g font-size="10" fill="#334155" text-anchor="middle" font-weight="600">
          <text x="342" y="206">20°C</text><text x="408" y="206">35°C</text><text x="474" y="206">60°C</text>
        </g>
      </svg>
      <figcaption>圖 E4-G5：(甲) 河口食物鏈微塑膠生物放大趨勢；(乙) 不同溫度下 PETase 酵素降解 PET 相對速率</figcaption>
    </figure>
  `,

  // ==================== 第 5 回圖表（fig-e5-g1 ~ fig-e5-g5，2025–2026 最新科學時事） ====================
  "fig-e5-g1": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 235" role="img" aria-label="2026諾貝爾物理獎南極冰立方微中子天文台與契忍可夫輻射示意圖">
        <rect x="0" y="0" width="530" height="235" fill="#ffffff" rx="8"/>
        <!-- Ice surface & depth layers -->
        <rect x="25" y="45" width="315" height="170" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" rx="4"/>
        <rect x="25" y="112" width="315" height="82" fill="#bae6fd" fill-opacity="0.7" stroke="#0369a1" stroke-dasharray="4 3"/>
        <line x1="25" y1="45" x2="340" y2="45" stroke="#0f172a" stroke-width="2.2"/>
        <text x="182" y="34" font-size="11.5" fill="#0f172a" text-anchor="middle" font-weight="700">南極冰原表面（冰立方天文台實驗室）</text>
        <!-- Depth labels -->
        <g font-size="9.5" fill="#0369a1" font-weight="700">
          <text x="32" y="60">0 m</text>
          <text x="32" y="124">1450 m</text>
          <text x="32" y="190">2450 m</text>
        </g>
        <!-- Sensor strings -->
        <g stroke="#334155" stroke-width="1.2">
          <line x1="110" y1="45" x2="110" y2="194"/><line x1="160" y1="45" x2="160" y2="194"/>
          <line x1="210" y1="45" x2="210" y2="194"/><line x1="260" y1="45" x2="260" y2="194"/>
          <line x1="310" y1="45" x2="310" y2="194"/>
        </g>
        <!-- Optical modules dots -->
        <g fill="#0f172a">
          <circle cx="110" cy="128" r="3"/><circle cx="110" cy="154" r="3"/><circle cx="110" cy="180" r="3"/>
          <circle cx="160" cy="128" r="3"/><circle cx="160" cy="154" r="3"/><circle cx="160" cy="180" r="3"/>
          <circle cx="210" cy="128" r="3"/><circle cx="210" cy="154" r="3"/><circle cx="210" cy="180" r="3"/>
          <circle cx="260" cy="128" r="3"/><circle cx="260" cy="154" r="3"/><circle cx="260" cy="180" r="3"/>
          <circle cx="310" cy="128" r="3"/><circle cx="310" cy="154" r="3"/><circle cx="310" cy="180" r="3"/>
        </g>
        <!-- Incoming neutrino from below/through Earth & Cherenkov blue cone -->
        <line x1="100" y1="224" x2="175" y2="165" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
        <circle cx="175" cy="165" r="5" fill="#dc2626"/>
        <polygon points="175,165 270,115 245,170" fill="#2563eb" fill-opacity="0.28" stroke="#2563eb" stroke-width="1.8"/>
        <line x1="175" y1="165" x2="275" y2="138" stroke="#1d4ed8" stroke-width="2.6"/>
        <text x="108" y="210" font-size="9.5" fill="#b91c1c" font-weight="700">穿透地球之高能微中子</text>
        <text x="228" y="106" font-size="10" fill="#1d4ed8" font-weight="700">藍光契忍可夫輻射 (420 nm)</text>
        <!-- Right info box -->
        <rect x="352" y="45" width="165" height="170" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <text x="434" y="68" font-size="11" fill="#0f172a" text-anchor="middle" font-weight="800">核心物理參數</text>
        <g font-size="10" fill="#334155">
          <text x="362" y="92">• 感測器：逾 5000 顆</text>
          <text x="362" y="114">• 冰層體積：1 km³</text>
          <text x="362" y="136">• 冰折射率：n = 1.31</text>
          <text x="362" y="158">• 藍光波長：420 nm</text>
          <text x="362" y="180">• 微中子：不帶電、</text>
          <text x="370" y="196">直線指源不受磁偏折</text>
        </g>
      </svg>
      <figcaption>圖 E5-G1：2026 年諾貝爾物理獎南極「冰立方」微中子天文台深層冰中偵測契忍可夫輻射示意圖</figcaption>
    </figure>
  `,

  "fig-e5-g2": `
    <figure class="exam-figure">
      <svg viewBox="0 0 510 240" role="img" aria-label="2026諾貝爾化學獎硤合自催化反應對映體過量值非線性放大曲線圖">
        <rect x="0" y="0" width="510" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="395" y2="35"/><line x1="65" y1="75" x2="395" y2="75"/>
          <line x1="65" y1="115" x2="395" y2="115"/><line x1="65" y1="155" x2="395" y2="155"/>
          <line x1="147.5" y1="35" x2="147.5" y2="195"/><line x1="230" y1="35" x2="230" y2="195"/>
          <line x1="312.5" y1="35" x2="312.5" y2="195"/><line x1="395" y1="35" x2="395" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="405" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">對映體過量值 ee (%)</text>
        <text x="230" y="230" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">自催化反應循環次數（輪）</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="39">100</text><text x="58" y="79">75</text><text x="58" y="119">50</text><text x="58" y="159">25</text><text x="58" y="198">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">0 (初始)</text><text x="147.5" y="211">第 1 輪</text><text x="230" y="211">第 2 輪</text><text x="312.5" y="211">第 3 輪</text><text x="395" y="211">第 4 輪</text>
        </g>
        <!-- Control (no autocatalysis): flat 0.5% -->
        <polyline points="65,194 147.5,194 230,194 312.5,194 395,194" fill="none" stroke="#94a3b8" stroke-width="2.6" stroke-dasharray="5 3"/>
        <!-- Soai autocatalysis: 0.5 (194) -> 12 (176) -> 68 (86) -> 98 (38) -> 99.9 (35) -->
        <polyline points="65,194 147.5,176 230,86 312.5,38 395,35" fill="none" stroke="#0d9488" stroke-width="3.4"/>
        <g fill="#0d9488">
          <circle cx="65" cy="194" r="3.5"/><circle cx="147.5" cy="176" r="4"/><circle cx="230" cy="86" r="4"/><circle cx="312.5" cy="38" r="4"/><circle cx="395" cy="35" r="4"/>
        </g>
        <g font-size="10" fill="#0f766e" font-weight="700">
          <text x="72" y="186">0.5%</text><text x="154" y="172">12%</text><text x="238" y="88">68%</text><text x="305" y="30">98%</text><text x="380" y="28">99.9%</text>
        </g>
        <rect x="408" y="54" width="96" height="68" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="415" y1="74" x2="436" y2="74" stroke="#0d9488" stroke-width="3.2"/><text x="441" y="78" font-size="10" fill="#0f172a" font-weight="700">自催化反應</text>
        <line x1="415" y1="100" x2="436" y2="100" stroke="#94a3b8" stroke-width="2.6" stroke-dasharray="5 3"/><text x="441" y="104" font-size="10" fill="#0f172a">無自催化組</text>
      </svg>
      <figcaption>圖 E5-G2：2026 年諾貝爾化學獎「硤合自催化反應」將 0.5% 微小鏡像不對稱放大至 99.9% 純手性曲線</figcaption>
    </figure>
  `,

  "fig-e5-g3": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 240" role="img" aria-label="2026諾貝爾生醫獎光遺傳學ChR2藍光刺激神經元膜電位變化圖">
        <rect x="0" y="0" width="530" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="40" x2="375" y2="40"/><line x1="65" y1="90" x2="375" y2="90"/>
          <line x1="65" y1="140" x2="375" y2="140"/><line x1="65" y1="190" x2="375" y2="190"/>
        </g>
        <!-- Light pulse 10~20 ms shaded bar (x=142.5 to 220) -->
        <rect x="142.5" y="28" width="77.5" height="162" fill="#dbeafe" fill-opacity="0.65"/>
        <text x="181" y="24" font-size="10" fill="#1d4ed8" text-anchor="middle" font-weight="700">10 ms 光脈衝刺激</text>
        <line x1="65" y1="190" x2="385" y2="190" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="190" x2="65" y2="25" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="112" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 112)" text-anchor="middle" font-weight="600">神經元膜電位 (mV)</text>
        <text x="220" y="226" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">時間 (ms)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="44">+30</text><text x="58" y="94">-20</text><text x="58" y="144">-55(閾值)</text><text x="58" y="176">-70(靜止)</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="206">0</text><text x="142.5" y="206">10</text><text x="220" y="206">20</text><text x="297.5" y="206">30</text><text x="375" y="206">40</text>
        </g>
        <!-- Threshold dashed -->
        <line x1="65" y1="140" x2="375" y2="140" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3"/>
        <!-- ChR2 + Blue light (470 nm): -70 (y=172) -> +30 (y=40) spike -> repolarize -70 -->
        <polyline points="65,172 142.5,172 162,140 178,40 198,182 225,172 375,172" fill="none" stroke="#2563eb" stroke-width="3.2"/>
        <!-- ChR2 + Red light (630 nm): flat -70 -->
        <polyline points="65,174 375,174" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3"/>
        <!-- Unmodified control + Blue light: flat -70 -->
        <polyline points="65,170 375,170" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="2 3"/>
        <rect x="386" y="42" width="136" height="98" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <g font-size="10" fill="#0f172a">
          <line x1="394" y1="62" x2="414" y2="62" stroke="#2563eb" stroke-width="3.2"/><text x="419" y="66" font-weight="700">ChR2＋藍光 470 nm</text>
          <line x1="394" y1="90" x2="414" y2="90" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/><text x="419" y="94">ChR2＋紅光 630 nm</text>
          <line x1="394" y1="118" x2="414" y2="118" stroke="#64748b" stroke-width="2" stroke-dasharray="2 3"/><text x="419" y="122">未轉殖＋藍光 470 nm</text>
        </g>
      </svg>
      <figcaption>圖 E5-G3：2026 年諾貝爾生醫獎「光遺傳學」ChR2 轉殖神經元於不同波長脈衝光照下之膜電位紀錄</figcaption>
    </figure>
  `,

  "fig-e5-g4": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 235" role="img" aria-label="鈣鈦礦矽串聯太陽能電池雙層光譜吸收分工示意圖">
        <rect x="0" y="0" width="520" height="235" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="45" x2="475" y2="45"/><line x1="65" y1="95" x2="475" y2="95"/><line x1="65" y1="145" x2="475" y2="145"/>
        </g>
        <!-- Shaded absorption bands: Perovskite 350~730 nm (x=88..288), Silicon 730~1107 nm (x=288..455) -->
        <rect x="88" y="48" width="200" height="147" fill="#dbeafe" fill-opacity="0.65"/>
        <rect x="288" y="88" width="167" height="107" fill="#fef3c7" fill-opacity="0.72"/>
        <line x1="65" y1="195" x2="485" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="25" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="112" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 112)" text-anchor="middle" font-weight="600">太陽輻射相對強度</text>
        <text x="275" y="226" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">太陽光波長 λ (nm)</text>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="88" y="210">350</text><text x="188" y="210">540</text><text x="288" y="210">730</text><text x="388" y="210">920</text><text x="455" y="210">1107</text>
        </g>
        <!-- Solar spectrum envelope -->
        <path d="M 75 195 Q 125 32, 188 45 Q 260 66, 288 88 Q 360 122, 455 162 L 480 175" fill="none" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="288" y1="35" x2="288" y2="195" stroke="#dc2626" stroke-dasharray="5 3" stroke-width="1.8"/>
        <text x="188" y="108" font-size="11" fill="#1d4ed8" text-anchor="middle" font-weight="800">頂層：鈣鈦礦</text>
        <text x="188" y="124" font-size="10" fill="#1e3a8a" text-anchor="middle">能隙 1.70 eV (λ ≤ 730 nm)</text>
        <text x="372" y="146" font-size="11" fill="#b45309" text-anchor="middle" font-weight="800">底層：矽晶</text>
        <text x="372" y="162" font-size="10" fill="#92400e" text-anchor="middle">能隙 1.12 eV (730～1107 nm)</text>
        <text x="385" y="50" font-size="10.5" fill="#0f766e" font-weight="800">串聯轉換效率達 34%</text>
      </svg>
      <figcaption>圖 E5-G4：鈣鈦礦－矽雙層串聯太陽能電池分工吸收短波與長波太陽光譜示意圖</figcaption>
    </figure>
  `,

  "fig-e5-g5": `
    <figure class="exam-figure">
      <svg viewBox="0 0 530 245" role="img" aria-label="2000至2100年全球升溫高排放路徑與1.5度有限過衝碳移除路徑圖">
        <rect x="0" y="0" width="530" height="245" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="465" y2="35"/><line x1="65" y1="75" x2="465" y2="75"/>
          <line x1="65" y1="115" x2="465" y2="115"/><line x1="65" y1="155" x2="465" y2="155"/>
          <line x1="145" y1="35" x2="145" y2="195"/><line x1="225" y1="35" x2="225" y2="195"/>
          <line x1="305" y1="35" x2="305" y2="195"/><line x1="385" y1="35" x2="385" y2="195"/>
        </g>
        <!-- 1.5°C Paris line (0°C=195, 3°C=35 -> 53.33px/deg; 1.5°C = 115) -->
        <line x1="65" y1="115" x2="465" y2="115" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="72" y="109" font-size="10" fill="#b45309" font-weight="700">巴黎協定 1.5°C 防線</text>
        <line x1="65" y1="195" x2="475" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="22" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">較工業化前升溫 (°C)</text>
        <text x="265" y="232" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">年份（西元）</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="39">+3.0</text><text x="58" y="79">+2.25</text><text x="58" y="119">+1.5</text><text x="58" y="159">+0.75</text><text x="58" y="198">0.0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="211">2000</text><text x="145" y="211">2020</text><text x="225" y="211">2040</text><text x="305" y="211">2060</text><text x="385" y="211">2080</text><text x="465" y="211">2100</text>
        </g>
        <!-- High emission path: 2000(+0.8=152) -> 2025(+1.4=120) -> 2100(+2.8=46) -->
        <polyline points="65,152 145,131 165,120 225,102 305,82 385,62 465,46" fill="none" stroke="#dc2626" stroke-width="3"/>
        <text x="405" y="46" font-size="10" fill="#b91c1c" font-weight="700">基準高排 (+2.8°C)</text>
        <!-- Limited overshoot + CDR path: 2025(+1.4=120) -> 2040 peak (+1.7=104) -> 2050 net-zero -> 2100 (+1.4=120) -->
        <path d="M 165 120 Q 205 104, 225 104 Q 265 105, 305 112 T 465 120" fill="none" stroke="#0d9488" stroke-width="3.2"/>
        <circle cx="225" cy="104" r="4" fill="#0d9488"/>
        <text x="230" y="96" font-size="10" fill="#0f766e" font-weight="700">2040 過衝峰值 +1.7°C</text>
        <text x="372" y="138" font-size="10" fill="#0f766e" font-weight="700">淨負排放碳移除 → 2100 降回 +1.4°C</text>
      </svg>
      <figcaption>圖 E5-G5：全球氣候「1.5°C 有限過衝（Overshoot）」結合淨負排放碳移除與基準高排升溫路徑對照圖</figcaption>
    </figure>
  `
});
