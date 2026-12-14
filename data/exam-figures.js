// 模擬試題專屬高品質向量圖表庫（純內嵌 SVG，離線與列印皆清晰不失真）
window.EXAM_FIGURES = {
  "fig-q2": `
    <figure class="exam-figure">
      <svg viewBox="0 0 460 230" role="img" aria-label="安全氣囊碰撞測試 v-t 圖">
        <rect x="0" y="0" width="460" height="230" fill="#ffffff" rx="8"/>
        <!-- Grid -->
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="420" y2="35"/>
          <line x1="65" y1="75" x2="420" y2="75"/>
          <line x1="65" y1="115" x2="420" y2="115"/>
          <line x1="65" y1="155" x2="420" y2="155"/>
          <line x1="130" y1="35" x2="130" y2="195"/>
          <line x1="195" y1="35" x2="195" y2="195"/>
          <line x1="260" y1="35" x2="260" y2="195"/>
          <line x1="325" y1="35" x2="325" y2="195"/>
          <line x1="390" y1="35" x2="390" y2="195"/>
        </g>
        <!-- Axes -->
        <line x1="65" y1="195" x2="430" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <!-- Labels -->
        <text x="20" y="115" font-size="12" fill="#0f172a" transform="rotate(-90 20 115)" text-anchor="middle" font-weight="600">速度 v (m/s)</text>
        <text x="245" y="222" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">時間 t (s)</text>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="58" y="39">20</text>
          <text x="58" y="79">15</text>
          <text x="58" y="119">10</text>
          <text x="58" y="159">5</text>
          <text x="58" y="198">0</text>
        </g>
        <g font-size="11" fill="#475569" text-anchor="middle">
          <text x="65" y="209">0</text>
          <text x="130" y="209">0.05</text>
          <text x="195" y="209">0.10</text>
          <text x="260" y="209">0.15</text>
          <text x="325" y="209">0.20</text>
          <text x="390" y="209">0.25</text>
        </g>
        <!-- Lines -->
        <line x1="65" y1="35" x2="130" y2="195" stroke="#dc2626" stroke-width="3"/>
        <line x1="65" y1="35" x2="390" y2="195" stroke="#2563eb" stroke-width="3" stroke-dasharray="7 4"/>
        <circle cx="65" cy="35" r="4" fill="#0f172a"/>
        <circle cx="130" cy="195" r="4" fill="#dc2626"/>
        <circle cx="390" cy="195" r="4" fill="#2563eb"/>
        <!-- Legend -->
        <rect x="245" y="38" width="170" height="48" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <line x1="258" y1="54" x2="285" y2="54" stroke="#dc2626" stroke-width="3"/>
        <text x="292" y="58" font-size="11.5" fill="#0f172a">甲（無安全氣囊）</text>
        <line x1="258" y1="73" x2="285" y2="73" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 3"/>
        <text x="292" y="77" font-size="11.5" fill="#0f172a">乙（配備安全氣囊）</text>
      </svg>
      <figcaption>圖 2：碰撞測試假人減速過程之速度—時間（v-t）關係圖</figcaption>
    </figure>
  `,

  "fig-q7": `
    <figure class="exam-figure">
      <svg viewBox="0 0 460 200" role="img" aria-label="強力磁鐵通過塑膠管、完整鋁管與開縫鋁管示意圖">
        <rect x="0" y="0" width="460" height="200" fill="#ffffff" rx="8"/>
        <!-- Tube 1: Plastic -->
        <g transform="translate(60, 20)">
          <rect x="28" y="8" width="24" height="24" fill="#ef4444" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="28" y="8" width="24" height="12" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>
          <text x="40" y="18" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">S</text>
          <text x="40" y="30" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">N</text>
          <line x1="40" y1="35" x2="40" y2="48" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
          <rect x="20" y="55" width="40" height="95" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2" rx="4"/>
          <text x="40" y="168" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">甲：塑膠管</text>
        </g>
        <!-- Tube 2: Complete Aluminum -->
        <g transform="translate(190, 20)">
          <rect x="28" y="8" width="24" height="24" fill="#ef4444" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="28" y="8" width="24" height="12" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>
          <text x="40" y="18" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">S</text>
          <text x="40" y="30" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">N</text>
          <rect x="20" y="55" width="40" height="95" fill="#cbd5e1" stroke="#334155" stroke-width="2" rx="4"/>
          <text x="40" y="168" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">乙：完整鋁管</text>
        </g>
        <!-- Tube 3: Slotted Aluminum -->
        <g transform="translate(320, 20)">
          <rect x="28" y="8" width="24" height="24" fill="#ef4444" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="28" y="8" width="24" height="12" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>
          <text x="40" y="18" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">S</text>
          <text x="40" y="30" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">N</text>
          <rect x="20" y="55" width="40" height="95" fill="#cbd5e1" stroke="#334155" stroke-width="2" rx="4"/>
          <rect x="37" y="54" width="6" height="97" fill="#ffffff" stroke="#334155" stroke-width="1"/>
          <text x="40" y="168" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">丙：縱向開縫鋁管</text>
        </g>
      </svg>
      <figcaption>圖 7：相同強力磁鐵（N 極朝下）鉛直下落通過三種等長圓管之實驗裝置</figcaption>
    </figure>
  `,

  "fig-q14": `
    <figure class="exam-figure">
      <svg viewBox="0 0 460 240" role="img" aria-label="硝酸鉀與氯化鈉水中溶解度曲線圖">
        <rect x="0" y="0" width="460" height="240" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="30" x2="415" y2="30"/>
          <line x1="65" y1="64" x2="415" y2="64"/>
          <line x1="65" y1="98" x2="415" y2="98"/>
          <line x1="65" y1="132" x2="415" y2="132"/>
          <line x1="65" y1="166" x2="415" y2="166"/>
          <line x1="152" y1="30" x2="152" y2="200"/>
          <line x1="240" y1="30" x2="240" y2="200"/>
          <line x1="327" y1="30" x2="327" y2="200"/>
          <line x1="415" y1="30" x2="415" y2="200"/>
        </g>
        <line x1="65" y1="200" x2="425" y2="200" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="200" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">溶解度 (g / 100 g 水)</text>
        <text x="240" y="232" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">水溫 (°C)</text>
        <g font-size="10.5" fill="#475569" text-anchor="end">
          <text x="58" y="34">125</text>
          <text x="58" y="68">100</text>
          <text x="58" y="102">75</text>
          <text x="58" y="136">50</text>
          <text x="58" y="170">25</text>
          <text x="58" y="203">0</text>
        </g>
        <g font-size="10.5" fill="#475569" text-anchor="middle">
          <text x="65" y="215">0</text>
          <text x="152" y="215">20</text>
          <text x="240" y="215">40</text>
          <text x="327" y="215">60</text>
          <text x="415" y="215">80</text>
        </g>
        <!-- KNO3 curve: (0,13)->(20,32)->(40,64)->(60,110)->(70,135) -->
        <path d="M 65 182 Q 152 156, 240 113 T 327 50 L 352 25" fill="none" stroke="#0d9488" stroke-width="3"/>
        <!-- NaCl curve: (0,35.7)->(20,36)->(40,36.5)->(60,37)->(80,38) -->
        <path d="M 65 151 L 152 151 L 240 150 L 327 149 L 415 148" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <!-- Key points -->
        <circle cx="152" cy="156" r="4" fill="#0d9488"/>
        <text x="160" y="172" font-size="10.5" fill="#0f766e" font-weight="600">(20°C, 32 g)</text>
        <circle cx="327" cy="50" r="4" fill="#0d9488"/>
        <text x="335" y="54" font-size="10.5" fill="#0f766e" font-weight="600">(60°C, 110 g)</text>
        <circle cx="152" cy="151" r="3.5" fill="#d97706"/>
        <circle cx="327" cy="149" r="3.5" fill="#d97706"/>
        <text x="332" y="142" font-size="10.5" fill="#b45309" font-weight="600">NaCl (36~37 g)</text>
        <text x="260" y="42" font-size="12" fill="#0f766e" font-weight="700">KNO₃</text>
      </svg>
      <figcaption>圖 14：硝酸鉀（KNO₃）與氯化鈉（NaCl）在水中的溶解度隨溫度變化曲線</figcaption>
    </figure>
  `,

  "fig-q22": `
    <figure class="exam-figure">
      <svg viewBox="0 0 460 220" role="img" aria-label="減數分裂單一細胞核 DNA 相對含量變化曲線">
        <rect x="0" y="0" width="460" height="220" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="45" x2="425" y2="45"/>
          <line x1="65" y1="90" x2="425" y2="90"/>
          <line x1="65" y1="135" x2="425" y2="135"/>
          <line x1="65" y1="180" x2="425" y2="180"/>
        </g>
        <line x1="65" y1="180" x2="430" y2="180" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="180" x2="65" y2="25" stroke="#0f172a" stroke-width="2"/>
        <text x="20" y="105" font-size="11.5" fill="#0f172a" transform="rotate(-90 20 105)" text-anchor="middle" font-weight="600">單核 DNA 相對含量</text>
        <text x="248" y="210" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">細胞分裂進程（時間）</text>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="56" y="49">4C</text>
          <text x="56" y="94">3C</text>
          <text x="56" y="139">2C</text>
          <text x="56" y="184">1C</text>
        </g>
        <!-- Curve: 2C -> ramp to 4C -> plateau -> drop to 2C -> plateau -> drop to 1C -->
        <polyline points="65,135 125,135 165,45 255,45 255,135 335,135 335,180 415,180" fill="none" stroke="#16a34a" stroke-width="3.2"/>
        <!-- Period labels -->
        <g font-size="12.5" fill="#15803d" font-weight="700" text-anchor="middle">
          <text x="95" y="124">甲</text>
          <text x="210" y="36">乙</text>
          <text x="295" y="124">丙</text>
          <text x="375" y="170">丁</text>
        </g>
      </svg>
      <figcaption>圖 22：某二倍體動物（2n = 8）生殖母細胞減數分裂時，單一細胞核 DNA 相對含量變化</figcaption>
    </figure>
  `,

  "fig-q30": `
    <figure class="exam-figure">
      <svg viewBox="0 0 460 230" role="img" aria-label="地震 P 波與 S 波走時曲線圖">
        <rect x="0" y="0" width="460" height="230" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="415" y2="35"/>
          <line x1="65" y1="75" x2="415" y2="75"/>
          <line x1="65" y1="115" x2="415" y2="115"/>
          <line x1="65" y1="155" x2="415" y2="155"/>
          <line x1="152" y1="35" x2="152" y2="195"/>
          <line x1="240" y1="35" x2="240" y2="195"/>
          <line x1="327" y1="35" x2="327" y2="195"/>
          <line x1="415" y1="35" x2="415" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="425" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="20" y="115" font-size="12" fill="#0f172a" transform="rotate(-90 20 115)" text-anchor="middle" font-weight="600">走時 t (秒)</text>
        <text x="245" y="224" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">震央距 d (公里)</text>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="58" y="39">40</text>
          <text x="58" y="79">30</text>
          <text x="58" y="119">20</text>
          <text x="58" y="159">10</text>
          <text x="58" y="198">0</text>
        </g>
        <g font-size="11" fill="#475569" text-anchor="middle">
          <text x="65" y="210">0</text>
          <text x="152" y="210">30</text>
          <text x="240" y="210">60</text>
          <text x="327" y="210">90</text>
          <text x="415" y="210">120</text>
        </g>
        <!-- S wave: (0,0) to (120, 40) -> (65,195) to (415,35) -->
        <line x1="65" y1="195" x2="415" y2="35" stroke="#dc2626" stroke-width="3"/>
        <text x="348" y="53" font-size="12" fill="#dc2626" font-weight="700">S 波</text>
        <!-- P wave: (0,0) to (120, 20) -> (65,195) to (415,115) -->
        <line x1="65" y1="195" x2="415" y2="115" stroke="#2563eb" stroke-width="3"/>
        <text x="358" y="143" font-size="12" fill="#2563eb" font-weight="700">P 波</text>
        <circle cx="415" cy="35" r="4" fill="#dc2626"/>
        <circle cx="415" cy="115" r="4" fill="#2563eb"/>
      </svg>
      <figcaption>圖 30：台灣東部外海淺層地震之 P 波與 S 波走時曲線</figcaption>
    </figure>
  `,

  "fig-g1": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 245" role="img" aria-label="台灣西岸潮位站農曆初一 24 小時潮高曲線圖">
        <rect x="0" y="0" width="520" height="245" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="485" y2="35"/>
          <line x1="65" y1="75" x2="485" y2="75"/>
          <line x1="65" y1="115" x2="485" y2="115"/>
          <line x1="65" y1="155" x2="485" y2="155"/>
          <line x1="65" y1="195" x2="485" y2="195"/>
          <line x1="170" y1="35" x2="170" y2="195"/>
          <line x1="275" y1="35" x2="275" y2="195"/>
          <line x1="380" y1="35" x2="380" y2="195"/>
          <line x1="485" y1="35" x2="485" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="495" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="12" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">潮高 (m)</text>
        <text x="275" y="232" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">觀測時間（小時）</text>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="58" y="39">4.0</text>
          <text x="58" y="79">3.0</text>
          <text x="58" y="119">2.0</text>
          <text x="58" y="159">1.0</text>
          <text x="58" y="198">0.0</text>
        </g>
        <g font-size="11" fill="#475569" text-anchor="middle">
          <text x="65" y="212">00:00</text>
          <text x="170" y="212">06:00</text>
          <text x="275" y="212">12:00</text>
          <text x="380" y="212">18:00</text>
          <text x="485" y="212">24:00</text>
        </g>
        <!-- Sinusoidal tide: High 3.6m at 3:00 (x=117.5, y=51), Low 0.6m at 9:12 (x=226, y=171), High 3.6m at 15:25 (x=335, y=51), Low 0.6m at 21:37 (x=443, y=171) -->
        <path d="M 65 111 C 82 70, 99 51, 117.5 51 C 154 51, 190 171, 226 171 C 262 171, 298 51, 335 51 C 371 51, 407 171, 443 171 C 461 171, 474 140, 485 106" fill="none" stroke="#0284c7" stroke-width="3.2"/>
        <!-- Highlight markers -->
        <circle cx="117.5" cy="51" r="4.5" fill="#0369a1"/>
        <text x="117.5" y="42" font-size="10.5" fill="#0369a1" text-anchor="middle" font-weight="700">03:00 (+3.6 m)</text>
        <circle cx="226" cy="171" r="4.5" fill="#d97706"/>
        <text x="226" y="187" font-size="10.5" fill="#b45309" text-anchor="middle" font-weight="700">09:12 (+0.6 m)</text>
        <circle cx="335" cy="51" r="4.5" fill="#0369a1"/>
        <text x="335" y="42" font-size="10.5" fill="#0369a1" text-anchor="middle" font-weight="700">15:25 (+3.6 m)</text>
        <circle cx="443" cy="171" r="4.5" fill="#d97706"/>
        <text x="443" y="187" font-size="10.5" fill="#b45309" text-anchor="middle" font-weight="700">21:37 (+0.6 m)</text>
      </svg>
      <figcaption>圖 G1：台灣西岸某潮位站於農曆初一（朔日）實測之 24 小時潮高變化曲線</figcaption>
    </figure>
  `,

  "fig-g2": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 225" role="img" aria-label="量子點粒徑、能隙大小與發光波長關係示意圖">
        <rect x="0" y="0" width="520" height="225" fill="#ffffff" rx="8"/>
        <text x="260" y="24" font-size="13" fill="#0f172a" text-anchor="middle" font-weight="700">CdSe 半導體量子點粒徑、能隙（ΔE）與放光波長關係</text>
        <!-- Small QD (Blue) -->
        <g transform="translate(55, 45)">
          <circle cx="45" cy="34" r="14" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
          <text x="45" y="64" font-size="11" fill="#0f172a" text-anchor="middle" font-weight="600">粒徑 2.2 nm</text>
          <line x1="15" y1="84" x2="75" y2="84" stroke="#1e293b" stroke-width="3"/>
          <line x1="15" y1="146" x2="75" y2="146" stroke="#1e293b" stroke-width="3"/>
          <line x1="45" y1="88" x2="45" y2="142" stroke="#2563eb" stroke-width="2.5"/>
          <polygon points="45,144 40,136 50,136" fill="#2563eb"/>
          <text x="80" y="118" font-size="11" fill="#1d4ed8" font-weight="700">ΔE 大</text>
          <text x="45" y="166" font-size="11.5" fill="#1d4ed8" text-anchor="middle" font-weight="700">藍光 460 nm</text>
        </g>
        <!-- Medium QD (Green) -->
        <g transform="translate(210, 45)">
          <circle cx="45" cy="34" r="20" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
          <text x="45" y="64" font-size="11" fill="#0f172a" text-anchor="middle" font-weight="600">粒徑 3.5 nm</text>
          <line x1="15" y1="96" x2="75" y2="96" stroke="#1e293b" stroke-width="3"/>
          <line x1="15" y1="146" x2="75" y2="146" stroke="#1e293b" stroke-width="3"/>
          <line x1="45" y1="100" x2="45" y2="142" stroke="#16a34a" stroke-width="2.5"/>
          <polygon points="45,144 40,136 50,136" fill="#16a34a"/>
          <text x="80" y="124" font-size="11" fill="#15803d" font-weight="700">ΔE 中</text>
          <text x="45" y="166" font-size="11.5" fill="#15803d" text-anchor="middle" font-weight="700">綠光 530 nm</text>
        </g>
        <!-- Large QD (Red) -->
        <g transform="translate(365, 45)">
          <circle cx="45" cy="34" r="26" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
          <text x="45" y="64" font-size="11" fill="#0f172a" text-anchor="middle" font-weight="600">粒徑 5.8 nm</text>
          <line x1="15" y1="108" x2="75" y2="108" stroke="#1e293b" stroke-width="3"/>
          <line x1="15" y1="146" x2="75" y2="146" stroke="#1e293b" stroke-width="3"/>
          <line x1="45" y1="112" x2="45" y2="142" stroke="#dc2626" stroke-width="2.5"/>
          <polygon points="45,144 40,136 50,136" fill="#dc2626"/>
          <text x="80" y="130" font-size="11" fill="#b91c1c" font-weight="700">ΔE 小</text>
          <text x="45" y="166" font-size="11.5" fill="#b91c1c" text-anchor="middle" font-weight="700">紅光 620 nm</text>
        </g>
      </svg>
      <figcaption>圖 G2：量子侷限效應造成同成分量子點隨粒徑增大而能隙縮小的發光示意圖</figcaption>
    </figure>
  `,

  "fig-g3": `
    <figure class="exam-figure">
      <svg viewBox="0 0 520 250" role="img" aria-label="TiO2 光觸媒降解亞甲藍濃度隨時間變化曲線圖">
        <rect x="0" y="0" width="520" height="250" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="365" y2="35"/>
          <line x1="65" y1="75" x2="365" y2="75"/>
          <line x1="65" y1="115" x2="365" y2="115"/>
          <line x1="65" y1="155" x2="365" y2="155"/>
          <line x1="140" y1="35" x2="140" y2="195"/>
          <line x1="215" y1="35" x2="215" y2="195"/>
          <line x1="290" y1="35" x2="290" y2="195"/>
          <line x1="365" y1="35" x2="365" y2="195"/>
        </g>
        <line x1="65" y1="195" x2="375" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
        <text x="18" y="115" font-size="11.5" fill="#0f172a" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">亞甲藍殘餘濃度 (mg/L)</text>
        <text x="215" y="232" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">反應時間 (min)</text>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="58" y="39">20</text>
          <text x="58" y="79">15</text>
          <text x="58" y="119">10</text>
          <text x="58" y="159">5</text>
          <text x="58" y="198">0</text>
        </g>
        <g font-size="11" fill="#475569" text-anchor="middle">
          <text x="65" y="212">0</text>
          <text x="140" y="212">15</text>
          <text x="215" y="212">30</text>
          <text x="290" y="212">45</text>
          <text x="365" y="212">60</text>
        </g>
        <!-- 乙組 UV 無觸媒: 20 -> 19.2 -->
        <polyline points="65,35 140,37 215,39 290,40 365,41.4" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5 3"/>
        <!-- 甲組 黑暗+奈米: 20 -> 18.0 -->
        <polyline points="65,35 140,47 215,50 290,51 365,51" fill="none" stroke="#475569" stroke-width="2.5"/>
        <!-- 丁組 可見光+奈米: 20 -> 17.6 -->
        <polyline points="65,35 140,46 215,50 290,52 365,54.2" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="2 3"/>
        <!-- 戊組 UV+微米粗粉: 20 -> 11.0 -->
        <polyline points="65,35 140,63 215,83 290,97 365,107" fill="none" stroke="#7c3aed" stroke-width="2.8"/>
        <!-- 丙組 UV+奈米TiO2: 20, 13, 8, 4.5, 2.0 -> y = 195 - c*8 -->
        <polyline points="65,35 140,91 215,131 290,159 365,179" fill="none" stroke="#0d9488" stroke-width="3.2"/>
        <g fill="#0d9488">
          <circle cx="65" cy="35" r="3.5"/><circle cx="140" cy="91" r="3.5"/><circle cx="215" cy="131" r="3.5"/><circle cx="290" cy="159" r="3.5"/><circle cx="365" cy="179" r="3.5"/>
        </g>
        <!-- Legend -->
        <rect x="382" y="34" width="130" height="135" fill="#f8fafc" stroke="#cbd5e1" rx="6"/>
        <g font-size="10.5" fill="#0f172a">
          <line x1="390" y1="52" x2="412" y2="52" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5 3"/><text x="417" y="56">乙：UV 無觸媒</text>
          <line x1="390" y1="76" x2="412" y2="76" stroke="#475569" stroke-width="2.5"/><text x="417" y="80">甲：暗＋奈米</text>
          <line x1="390" y1="100" x2="412" y2="100" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="2 3"/><text x="417" y="104">丁：可見光＋奈米</text>
          <line x1="390" y1="124" x2="412" y2="124" stroke="#7c3aed" stroke-width="2.8"/><text x="417" y="128">戊：UV＋微米</text>
          <line x1="390" y1="148" x2="412" y2="148" stroke="#0d9488" stroke-width="3.2"/><text x="417" y="152" font-weight="700">丙：UV＋奈米</text>
        </g>
      </svg>
      <figcaption>圖 G3：五組實驗之亞甲藍殘餘濃度隨時間變化曲線（初始濃度 20.0 mg/L，25°C，pH = 7）</figcaption>
    </figure>
  `,

  "fig-g4": `
    <figure class="exam-figure">
      <svg viewBox="0 0 500 225" role="img" aria-label="離島五種近緣鳥類支序演化樹示意圖">
        <rect x="0" y="0" width="500" height="225" fill="#ffffff" rx="8"/>
        <!-- Root to Node0 -->
        <line x1="220" y1="205" x2="220" y2="180" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Branch to Outgroup 戊 -->
        <line x1="220" y1="180" x2="75" y2="48" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Branch to Node 1 -->
        <line x1="220" y1="180" x2="310" y2="132" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Trait W tick -->
        <line x1="252" y1="152" x2="266" y2="168" stroke="#dc2626" stroke-width="3"/>
        <text x="274" y="172" font-size="11" fill="#dc2626" font-weight="700">性狀 W（耐鹽腺特化）</text>
        <!-- Node 1 to Node 2 (甲,乙) and Node 3 (丙,丁) -->
        <line x1="310" y1="132" x2="215" y2="92" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="310" y1="132" x2="405" y2="92" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Trait X on branch to Node 2 -->
        <line x1="268" y1="106" x2="258" y2="122" stroke="#2563eb" stroke-width="3"/>
        <text x="150" y="128" font-size="10.5" fill="#1d4ed8" font-weight="700">性狀 X（長彎喙）</text>
        <!-- Trait Y on branch to Node 3 -->
        <line x1="352" y1="106" x2="362" y2="122" stroke="#16a34a" stroke-width="3"/>
        <text x="366" y="128" font-size="10.5" fill="#15803d" font-weight="700">性狀 Y（紅色冠羽）</text>
        <!-- Node 2 to 甲, 乙 -->
        <line x1="215" y1="92" x2="170" y2="48" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="215" y1="92" x2="260" y2="48" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Node 3 to 丙, 丁 -->
        <line x1="405" y1="92" x2="360" y2="48" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="405" y1="92" x2="450" y2="48" stroke="#0f172a" stroke-width="2.5"/>
        <!-- Nodes -->
        <circle cx="310" cy="132" r="5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.5"/>
        <text x="310" y="150" font-size="10.5" fill="#b45309" text-anchor="middle" font-weight="700">節點 1</text>
        <circle cx="215" cy="92" r="5" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>
        <text x="186" y="96" font-size="10.5" fill="#1d4ed8" font-weight="700">節點 2</text>
        <circle cx="405" cy="92" r="5" fill="#22c55e" stroke="#0f172a" stroke-width="1.5"/>
        <text x="415" y="96" font-size="10.5" fill="#15803d" font-weight="700">節點 3</text>
        <!-- Species labels -->
        <g font-size="13" fill="#0f172a" font-weight="700" text-anchor="middle">
          <text x="75" y="34">戊（外群）</text>
          <text x="170" y="34">甲</text>
          <text x="260" y="34">乙</text>
          <text x="360" y="34">丙</text>
          <text x="450" y="34">丁</text>
        </g>
      </svg>
      <figcaption>圖 G4：依據粒線體 DNA 序列與形態衍生性狀建構之五種離島鳥類支序演化樹</figcaption>
    </figure>
  `,

  "fig-g5": `
    <figure class="exam-figure">
      <svg viewBox="0 0 540 250" role="img" aria-label="1985至2025年赤道太平洋海溫距平與表層海水 pH 趨勢圖">
        <rect x="0" y="0" width="540" height="250" fill="#ffffff" rx="8"/>
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="65" y1="35" x2="465" y2="35"/>
          <line x1="65" y1="75" x2="465" y2="75"/>
          <line x1="65" y1="115" x2="465" y2="115"/>
          <line x1="65" y1="155" x2="465" y2="155"/>
          <line x1="65" y1="195" x2="465" y2="195"/>
        </g>
        <!-- Zero anomaly dashed line -->
        <line x1="65" y1="115" x2="465" y2="115" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <!-- Axes -->
        <line x1="65" y1="195" x2="465" y2="195" stroke="#0f172a" stroke-width="2"/>
        <line x1="65" y1="195" x2="65" y2="25" stroke="#dc2626" stroke-width="2"/>
        <line x1="465" y1="195" x2="465" y2="25" stroke="#0d9488" stroke-width="2"/>
        <!-- Left Y: SST Anomaly (-2 to +2 °C) -->
        <text x="18" y="115" font-size="11.5" fill="#dc2626" transform="rotate(-90 18 115)" text-anchor="middle" font-weight="600">海表溫度距平 (°C)</text>
        <g font-size="10.5" fill="#dc2626" text-anchor="end">
          <text x="58" y="39">+2.0</text>
          <text x="58" y="79">+1.0</text>
          <text x="58" y="119">0.0</text>
          <text x="58" y="159">-1.0</text>
          <text x="58" y="198">-2.0</text>
        </g>
        <!-- Right Y: Seawater pH (8.14 down to 8.02) -->
        <text x="520" y="115" font-size="11.5" fill="#0d9488" transform="rotate(90 520 115)" text-anchor="middle" font-weight="600">表層海水 pH 值</text>
        <g font-size="10.5" fill="#0d9488" text-anchor="start">
          <text x="472" y="39">8.14</text>
          <text x="472" y="79">8.11</text>
          <text x="472" y="119">8.08</text>
          <text x="472" y="159">8.05</text>
          <text x="472" y="198">8.02</text>
        </g>
        <!-- X axis years -->
        <g font-size="11" fill="#475569" text-anchor="middle">
          <text x="65" y="212">1985</text>
          <text x="165" y="212">1995</text>
          <text x="265" y="212">2005</text>
          <text x="365" y="212">2015</text>
          <text x="465" y="212">2025</text>
        </g>
        <text x="265" y="236" font-size="12" fill="#0f172a" text-anchor="middle" font-weight="600">觀測年份（西元）</text>
        <!-- SST Anomaly jagged series with 1998 (+2.3), 2016 (+2.2), 2024 (+2.0) El Nino peaks -->
        <polyline points="65,130 90,95 115,148 145,105 165,118 195,30 215,165 245,102 265,112 295,88 320,152 350,105 375,32 405,138 430,155 455,38 465,100" fill="none" stroke="#dc2626" stroke-width="2.2" opacity="0.88"/>
        <text x="195" y="24" font-size="9.5" fill="#b91c1c" text-anchor="middle" font-weight="700">1997-98</text>
        <text x="375" y="24" font-size="9.5" fill="#b91c1c" text-anchor="middle" font-weight="700">2015-16</text>
        <text x="448" y="28" font-size="9.5" fill="#b91c1c" text-anchor="middle" font-weight="700">2023-24</text>
        <!-- Seawater pH downward trend: 8.12 (y=61.7) to 8.04 (y=168.3) -->
        <polyline points="65,62 115,74 165,89 215,101 265,115 315,128 365,142 415,155 465,168" fill="none" stroke="#0d9488" stroke-width="3.2"/>
        <circle cx="65" cy="62" r="3.5" fill="#0d9488"/>
        <circle cx="465" cy="168" r="3.5" fill="#0d9488"/>
        <text x="95" y="55" font-size="10.5" fill="#0f766e" font-weight="700">pH 8.12</text>
        <text x="435" y="185" font-size="10.5" fill="#0f766e" font-weight="700">pH 8.04</text>
      </svg>
      <figcaption>圖 G5：1985～2025 年赤道中東太平洋海表溫度距平（紅線）與表層海水 pH 值（青線）變化趨勢</figcaption>
    </figure>
  `
};
