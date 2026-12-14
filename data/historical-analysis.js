// 108～115 學年度大學學測自然考科歷年試題分析與 108 課綱觀念對照資料庫
window.GSAT_ANALYSIS = {
  officialPortal: {
    name: "大學入學考試中心（CEEC）學科能力測驗歷年試題及答題卷專區",
    url: "https://www.ceec.edu.tw/xmfile?xsmsid=0J052424752724817005",
    altUrl: "https://www.ceec.edu.tw/XWM/List?sectionId=3769c02d-0453-48b0-a59e-1147fa041535",
    note: "因作業環境網路下載權限限制，本站未直接自動抓取外部 PDF 檔案；已完整整理 108～115 學年度官方考科規格、五標統計、出題焦點與下載指引，您可直接前往大考中心官方專區下載原版試題本、參考答案與非選擇題評分原則，並歸檔於本專案 pdfs/ 資料夾。"
  },

  // 108～115 年逐年試題檔案、五標（大考中心官方數據）與命題焦點
  years: [
    {
      year: 115,
      adYear: 2026,
      curriculum: "108課綱",
      totalQuestions: 56,
      part1Count: 36,
      part2Count: 20,
      nonChoiceCount: 8,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "約 50 個圖表（歷年新高）",
      standards: { top: 13, front: 12, avg: 9, back: 7, bottom: 5 },
      subjectCounts: { physics: 14, chemistry: 14, biology: 14, earth: 14 },
      difficulty: "中偏難（圖表閱讀量極高）",
      highlights: [
        "物理：結合半導體先進製程 EUV 光源與汞原子能階、海岸潮汐觀測站能量轉換",
        "化學：納入 2023 諾貝爾化學獎「奈米量子點」（ZnS 量子點製程與廷得耳效應）、香蕉鉀鹽分析",
        "生物：演化與遺傳比重偏高，連續兩年考出支序系統學（支序圖判讀）、細胞分裂與基因調控",
        "地科：天文開場，結合地震與海嘯預警防災系統，計算與邏輯推論題增多"
      ],
      pdfHint: "115學年度學測自然考科：試題本、答題卷、選擇題答案、非選擇題評分原則"
    },
    {
      year: 114,
      adYear: 2025,
      curriculum: "108課綱",
      totalQuestions: 57,
      part1Count: 36,
      part2Count: 21,
      nonChoiceCount: 9,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "約 25 個以上圖表",
      standards: { top: 13, front: 12, avg: 9, back: 7, bottom: 5 },
      subjectCounts: { physics: 14, chemistry: 15, biology: 14, earth: 14 },
      difficulty: "中偏難（地科與物理難度提升）",
      highlights: [
        "物理：量子現象占比提升、因次分析，結合諾貝爾獎 AI 神經網絡概念與數據線性擬合",
        "化學：綠色化學與光觸媒材料、圖表題占約五成，重數據推論與生活能源應用",
        "生物：記憶題大幅減少，重細胞分裂、生態系能量流動、演化樹與繪製平滑曲線",
        "地科：乾濕球溫度計、颱風路徑修正、地層東傾／西傾立體空間判讀，鑑別度高"
      ],
      pdfHint: "114學年度學測自然考科：試題本、答題卷、選擇題答案、非選擇題評分原則"
    },
    {
      year: 113,
      adYear: 2024,
      curriculum: "108課綱",
      totalQuestions: 56,
      part1Count: 36,
      part2Count: 20,
      nonChoiceCount: 8,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "約 24 個以上圖表",
      standards: { top: 13, front: 12, avg: 9, back: 6, bottom: 5 },
      subjectCounts: { physics: 14, chemistry: 14, biology: 14, earth: 14 },
      difficulty: "適中偏難（探究與實作扎實）",
      highlights: [
        "物理：「電與磁的統一」與「能量」比重最高，融入電冰箱冷媒、安全氣囊緩衝、磁鐵等速下落變因分析",
        "化學：有機化合物、化學計量與能源素養結合，非選計算與數據分析配分比重偏高",
        "生物：落實探究與實作（捕蠅草閉合電位機制），涵蓋細胞學、孟德爾遺傳、演化與碳循環",
        "地科：全球變遷、板塊運動、大氣與海洋環流（聖嬰現象），與物理、生物跨科整合度高"
      ],
      pdfHint: "113學年度學測自然考科：試題本、答題卷、選擇題答案、非選擇題評分原則"
    },
    {
      year: 112,
      adYear: 2023,
      curriculum: "108課綱",
      totalQuestions: 60,
      part1Count: 36,
      part2Count: 24,
      nonChoiceCount: 8,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "16 張圖、9 張表",
      standards: { top: 13, front: 11, avg: 9, back: 6, bottom: 5 },
      subjectCounts: { physics: 15, chemistry: 15, biology: 15, earth: 15 },
      difficulty: "偏難（新課綱鑑別度高峰）",
      highlights: [
        "物理：抽象符號推導關係式增加，結合水力發電取代燃煤與放射性同位素衰變（跨地科）",
        "化學：圖表題比例高達八成，納入 2022 諾貝爾化學獎（點擊化學／有機分子應用）",
        "生物：近屆難度高點，高度強調實驗設計、CMV 病毒基因轉移與邏輯推論",
        "地科：氣候變遷機率分布圖、潮汐圖判讀、乾濕球相對濕度、板塊隱沒帶"
      ],
      pdfHint: "112學年度學測自然考科：試題本、答題卷、選擇題答案、非選擇題評分原則"
    },
    {
      year: 111,
      adYear: 2022,
      curriculum: "108課綱",
      totalQuestions: 56,
      part1Count: 36,
      part2Count: 20,
      nonChoiceCount: 8,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "約 20 個圖表",
      standards: { top: 14, front: 12, avg: 10, back: 7, bottom: 5 },
      subjectCounts: { physics: 14, chemistry: 14, biology: 14, earth: 14 },
      difficulty: "適中偏易（108課綱首屆）",
      highlights: [
        "首屆採用「卷卡合一」與第貳部分混合題／非選擇題架構，四科單選＋多選各均分 9 題",
        "物理：重物體運動、牛頓力學、電與磁的統一（含都卜勒效應跨生物血流儀）",
        "化學：物質構造、反應速率與環保議題（碳循環、黑碳汙染物移除跨地科）",
        "生物與地科：聚焦高一必修三大核心（細胞、遺傳、演化）及極端氣候、颱風與板塊"
      ],
      pdfHint: "111學年度學測自然考科：試題本、答題卷、選擇題答案、非選擇題評分原則"
    },
    {
      year: 110,
      adYear: 2021,
      curriculum: "99課綱微調",
      totalQuestions: 68,
      part1Count: 40,
      part2Count: 28,
      nonChoiceCount: 0,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "全選擇題型",
      standards: { top: 13, front: 12, avg: 8, back: 6, bottom: 5 },
      subjectCounts: { physics: 17, chemistry: 17, biology: 17, earth: 17 },
      difficulty: "適中（物理偏易、生物偏細）",
      highlights: [
        "99課綱末屆，全卷 68 題均為選擇題（第壹部分 40 題必答、第貳部分 28 題答對 24 題即滿分）",
        "物理：回歸基本觀念，考出密度漸變溶液光折射、電子雙狹縫干涉（物質波）",
        "化學：碳循環與氧化還原、酸鹼指示劑、醇類球棍模型、莫耳燃燒熱與赫斯定律",
        "生物與地科：動植物生理與光週期較細緻；地科結合探空氣球、潮位站與地震波走時曲線"
      ],
      pdfHint: "110學年度學測自然考科：試題本、選擇題參考答案"
    },
    {
      year: 109,
      adYear: 2020,
      curriculum: "99課綱微調",
      totalQuestions: 68,
      part1Count: 40,
      part2Count: 28,
      nonChoiceCount: 0,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "全選擇題型",
      standards: { top: 13, front: 11, avg: 8, back: 6, bottom: 5 },
      subjectCounts: { physics: 17, chemistry: 17, biology: 16, earth: 18 },
      difficulty: "中偏難（物理計算與應用加重）",
      highlights: [
        "物理：牛頓運動定律、功與能量、動量與碰撞占比逾四成，出現熱氣球鉛直上拋與 v-t 圖計算",
        "化學：原子內部結構（夸克、金箔實驗）、莫耳化學計量、氧化還原反應",
        "生物：跨科整合增加（物生、化生跨科），並觸及膜電位等較深入生理機制",
        "地科：地質事件排序、板塊構造、大氣垂直結構、哈伯定律與海水垂直分層"
      ],
      pdfHint: "109學年度學測自然考科：試題本、選擇題參考答案"
    },
    {
      year: 108,
      adYear: 2019,
      curriculum: "99課綱微調",
      totalQuestions: 68,
      part1Count: 40,
      part2Count: 28,
      nonChoiceCount: 0,
      durationMin: 110,
      maxScore: 128,
      chartsCount: "素養導向轉型起點",
      standards: { top: 13, front: 11, avg: 8, back: 6, bottom: 5 },
      subjectCounts: { physics: 17, chemistry: 17, biology: 17, earth: 17 },
      difficulty: "適中（跨科素養題顯著增加）",
      highlights: [
        "108課綱上路前導轉型卷，跨領域綜合題與科學史、生活情境題比例大幅提高",
        "物理：基礎物理(一)占逾八成，聚焦能量、波動、量子現象與基本交互作用",
        "化學：高一化學反應與高二有機化合物為大宗，重視濾紙層析、萃取與界面活性劑實驗",
        "生物與地科：細胞、遺傳與科學史；地科扣合莫拉克颱風十週年、空汙、聖嬰與黑體輻射"
      ],
      pdfHint: "108學年度學測自然考科：試題本、選擇題參考答案"
    }
  ],

  // 結構比較：99 課綱（108–110）vs 108 課綱（111–115）
  eraComparison: {
    newEra: {
      label: "111～115 學年度（108 課綱新制）",
      summary: "四科嚴格維持 1:1:1:1 均衡配分；第壹部分各科 9 題（共 36 題 72 分），第貳部分混合題與非選擇題（占 56 分，含約 25% 跨科整合與探究實作評量）。",
      shares: [
        { key: "physics", name: "物理科", percent: 25, color: "#2563eb", detail: "單科 9 題 + 混合/跨科 5 題（約 32 分）" },
        { key: "chemistry", name: "化學科", percent: 25, color: "#0d9488", detail: "單科 9 題 + 混合/跨科 5 題（約 32 分）" },
        { key: "biology", name: "生物科", percent: 25, color: "#16a34a", detail: "單科 9 題 + 混合/跨科 5 題（約 32 分）" },
        { key: "earth", name: "地球科學", percent: 25, color: "#d97706", detail: "單科 9 題 + 混合/跨科 5 題（約 32 分）" }
      ],
      formatShares: [
        { name: "單科選擇題（第壹部分）", percent: 56.25, score: 72, color: "#1e3a8a" },
        { name: "混合題組・選擇題（含跨科）", percent: 18.75, score: 24, color: "#0284c7" },
        { name: "混合題組・非選擇手寫／作圖題", percent: 25.0, score: 32, color: "#f59e0b" }
      ]
    },
    oldEra: {
      label: "108～110 學年度（99 課綱微調）",
      summary: "全卷 68 題均為選擇題（第壹部分 40 題必答、第貳部分 28 題選答計分上限），尚未獨立設非選擇題，但自 108 年起已明顯導入跨科情境閱讀題。",
      shares: [
        { key: "physics", name: "物理科", percent: 25, color: "#2563eb", detail: "約 17 題（含跨科）" },
        { key: "chemistry", name: "化學科", percent: 25, color: "#0d9488", detail: "約 17 題（含跨科）" },
        { key: "biology", name: "生物科", percent: 25, color: "#16a34a", detail: "約 17 題（含跨科）" },
        { key: "earth", name: "地球科學", percent: 25, color: "#d97706", detail: "約 17 題（含跨科）" }
      ],
      formatShares: [
        { name: "第壹部分選擇題（必答）", percent: 62.5, score: 80, color: "#1e3a8a" },
        { name: "第貳部分選擇題（28題取24題滿分）", percent: 37.5, score: 48, color: "#0284c7" },
        { name: "非選擇手寫／作圖題", percent: 0, score: 0, color: "#cbd5e1" }
      ]
    }
  },

  // 四科＋探究與實作 各單元出題觀念比重（綜合 108～115 年統計，並著重 111–115 108 課綱權重）
  subjectTopicWeights: {
    physics: {
      name: "物理科",
      color: "#2563eb",
      bg: "#eff6ff",
      avgQuestions: "14 題／年（約 25%）",
      trendNote: "108 課綱下，「電與磁的統一」、「能量轉換」與「量子現象」為前三大高頻核心；計算大幅簡化，改考因次分析、符號關係式與實驗圖表判讀。",
      topics: [
        { name: "電與磁的統一（電磁感應、電流磁效應、電磁波）", weight: 24, freq: "8/8 屆必考", trend: "上升", examples: "113 磁鐵下落、115 電磁波頻段與通訊、111 電磁感應" },
        { name: "能量形式、轉換、功與守恆（含質能互換）", weight: 22, freq: "8/8 屆必考", trend: "穩定高頻", examples: "115 潮汐發電轉換、114 因次與能量、112 水力取代燃煤" },
        { name: "力與運動（運動學圖表、牛頓定律、克卜勒與重力）", weight: 20, freq: "8/8 屆必考", trend: "穩定", examples: "113 安全氣囊緩衝、111 颱風受力、109 v-t 圖與碰撞" },
        { name: "量子現象（光子能量、光電效應、原子能階、波粒二象性）", weight: 16, freq: "7/8 屆高頻", trend: "顯著上升", examples: "115 半導體 EUV 與汞能階、114 量子高占比、110 電子雙狹縫" },
        { name: "波動、光學與聲音（折射、干涉、都卜勒效應）", weight: 11, freq: "7/8 屆", trend: "跨科常客", examples: "111 都卜勒血流儀（跨生）、110 漸變折射率" },
        { name: "物質組成、基本交互作用與科學尺度／SI 單位", weight: 7, freq: "6/8 屆", trend: "基礎必備", examples: "114 單位因次、112 放射性衰變（跨地）、108 科學史" }
      ]
    },
    chemistry: {
      name: "化學科",
      color: "#0d9488",
      bg: "#f0fdfa",
      avgQuestions: "14–15 題／年（約 25%）",
      trendNote: "重視實驗設計、物質分離鑑定、反應計量與圖表數據推理；諾貝爾獎新材料（量子點、點擊化學、光觸媒）與永續能源題材頻繁入題。",
      topics: [
        { name: "化學反應、化學計量與反應熱（莫耳、限量試劑、放吸熱）", weight: 24, freq: "8/8 屆必考", trend: "穩定核心", examples: "115 量子點計量、113 非選計量計算、110 燃燒熱" },
        { name: "物質的構造、化學鍵、極性與分離純化（層析、萃取、膠體）", weight: 21, freq: "8/8 屆必考", trend: "實驗高頻", examples: "115 廷得耳效應、114 結構與性質、108/110 濾紙層析" },
        { name: "水溶液反應（溶解度曲線、沉澱、酸鹼 pH 與中和）", weight: 18, freq: "8/8 屆必考", trend: "圖表化", examples: "115 香蕉鉀鹽與沉澱表、112 溶解度推論、110 指示劑" },
        { name: "氧化還原反應與電化學（電池、碳循環、腐蝕與光觸媒）", weight: 16, freq: "8/8 屆必考", trend: "跨科高頻", examples: "114 光觸媒氧化還原、111 黑碳與碳循環、109 氧化還原" },
        { name: "綠色化學、永續能源與有機分子結構（官能基、介面活性劑）", weight: 12, freq: "7/8 屆", trend: "素養熱點", examples: "115 有機分子與生物行為、113 有機與能源、112 點擊化學" },
        { name: "反應速率與影響變因（溫度、濃度、催化劑、接觸面積）", weight: 9, freq: "6/8 屆", trend: "探究常客", examples: "114 光觸媒速率曲線、111 反應速率比較" }
      ]
    },
    biology: {
      name: "生物科",
      color: "#16a34a",
      bg: "#f0fdf4",
      avgQuestions: "14 題／年（約 25%）",
      trendNote: "108 課綱必修聚焦「細胞、遺傳、演化與多樣性」三大軸線；記憶題銳減，轉向大量長文與實驗數據推理，支序圖（演化樹）已成近年絕對必考題型。",
      topics: [
        { name: "遺傳法則、染色體學說與分子遺傳（DNA/RNA、基因表現調控）", weight: 28, freq: "8/8 屆必考", trend: "比重最高", examples: "115 基因調控、113 孟德爾遺傳、112 病毒基因轉移" },
        { name: "演化論、支序系統學與生物多樣性（演化樹、分子證據、天擇）", weight: 26, freq: "8/8 屆必考", trend: "顯著上升", examples: "115/114 連兩年支序圖判讀、113 演化與天擇" },
        { name: "細胞構造、顯微觀察與能量代謝（胞器、ATP、光合與呼吸）", weight: 22, freq: "8/8 屆必考", trend: "基礎核心", examples: "114 葉片表皮觀察與作圖、113 細胞學、111 細胞能量" },
        { name: "細胞週期、有絲分裂與減數分裂（染色體套數與 DNA 量變化）", weight: 14, freq: "7/8 屆", trend: "圖表必考", examples: "115 細胞分裂時期判讀、114 有絲與減數比較" },
        { name: "探究實驗與跨科生態／生理情境（碳循環、生理電訊號、能量流）", weight: 10, freq: "7/8 屆", trend: "混合題常客", examples: "114 生態系能量流、113 捕蠅草閉合電量、111 血流儀" }
      ]
    },
    earth: {
      name: "地球科學",
      color: "#d97706",
      bg: "#fffbeb",
      avgQuestions: "14 題／年（約 25%）",
      trendNote: "從傳統背圖轉型為「真實觀測數據判讀＋空間立體推理」，114 與 115 學測難度明顯攀升；防災（地震、海嘯、颱風）與全球氣候變遷幾乎年年入題。",
      topics: [
        { name: "大氣變化與天氣系統（溫壓結構、飽和水氣、乾濕球、颱風與鋒面）", weight: 24, freq: "8/8 屆必考", trend: "高難度圖表", examples: "114 乾濕球與颱風路徑、112 相對濕度、110 探空與降雨" },
        { name: "固體地球、板塊構造與防災（台灣地質、地層傾角、地震波、海嘯）", weight: 24, freq: "8/8 屆必考", trend: "空間推理增加", examples: "115 地震與海嘯預警、114 東傾西傾地層、112 隱沒帶" },
        { name: "全球氣候變遷與海氣交互作用（聖嬰現象、古氣候、溫室效應）", weight: 20, freq: "8/8 屆必考", trend: "跨科主軸", examples: "113 聖嬰與全球變遷、112 氣候變遷機率圖、111 暖化" },
        { name: "天文觀測與宇宙（視運動、星等、黑體輻射、都卜勒紅移、日月相）", weight: 18, freq: "8/8 屆必考", trend: "穩定開場", examples: "115 天文開場、109 哈伯定律、108 恆星顏色與黑體輻射" },
        { name: "海洋環流、海水垂直結構與潮汐觀測（溫鹽深、潮位圖、波浪）", weight: 14, freq: "7/8 屆", trend: "跨物理整合", examples: "115 潮汐發電（跨物）、112/110 潮汐站預報與深海剖面" }
      ]
    },
    inquiry: {
      name: "探究與實作（貫穿四科）",
      color: "#7c3aed",
      bg: "#f5f3ff",
      avgQuestions: "約 12–16 題融入（占總分 20%～30%）",
      trendNote: "不單獨設科，而是深度嵌入第貳部分混合題與部分選擇題；考驗四大探究歷程（觀察定題 po、計畫執行 pe、分析發現 pa、討論傳達 pc）。",
      topics: [
        { name: "分析與發現（pa）：數據轉譯、趨勢線繪製、誤差評估與因果推論", weight: 38, freq: "111–115 每屆必考", trend: "核心占比最高", examples: "115 50個圖表判讀、114 平滑曲線作圖與線性趨勢" },
        { name: "計畫與執行（pe）：操作／控制／應變變因辨識、對照組與儀器設計", weight: 28, freq: "111–115 每屆必考", trend: "穩定必考", examples: "113 磁鐵下落與捕蠅草變因、112 病毒實驗對照組" },
        { name: "觀察與定題（po）：從現象或長文擷取科學問題、建立可驗證假說", weight: 18, freq: "111–115 每屆必考", trend: "長文閱讀整合", examples: "115/114 科普與諾貝爾獎情境閱讀定題" },
        { name: "討論與傳達（pc）：精確科學語言簡答、檢視論證合理性與模型修正", weight: 16, freq: "111–115 每屆必考", trend: "非選得分關鍵", examples: "111–115 每年 8–9 題非選說明理由與結論表述" }
      ]
    }
  },

  // 各科重點觀念 × 108 課綱學習內容正式對應總表（與本網站模擬考題號精準連結）
  curriculumLinks: [
    // 物理
    {
      id: "phy-1", subject: "physics", subjectName: "物理",
      code: "PEa-Vc-1 / PEa-Vc-2",
      unit: "自然界的尺度與單位",
      concept: "SI 基本單位、因次分析與科學數量級估算",
      curriculumDesc: "理解國際標準單位與導出物理量之因次關係，能由基本量檢驗公式合理性並估算微觀至巨觀尺度。",
      examLogic: "114 學測直接考驗物理量因次互換；常與新科技單位（如奈米 nm、電子伏特 eV、千瓦時 kWh）結合。",
      crossLink: "跨化學（原子尺度 10⁻¹⁰ m）、跨地科（天文單位與光年）",
      mockRefs: [1, 41]
    },
    {
      id: "phy-2", subject: "physics", subjectName: "物理",
      code: "PEb-Vc-4 / PEb-Vc-5",
      unit: "力與運動",
      concept: "牛頓三大運動定律、接觸力（摩擦力／正向力）與 v-t 圖分析",
      curriculumDesc: "應用慣性定律、F=ma、作用力與反作用力分析受力與運動狀態變化，並判讀運動學圖表斜率與面積。",
      examLogic: "常包裝在生活安全情境（如 113 汽車安全氣囊緩衝時間與平均受力、111 氣旋受力、109 v-t 圖判讀）。",
      crossLink: "跨地科（科氏力與大氣受力平衡）",
      mockRefs: [2, 3, 7]
    },
    {
      id: "phy-3", subject: "physics", subjectName: "物理",
      code: "PKb-Vc-1 / PKb-Vc-2",
      unit: "萬有引力與天體運動",
      concept: "克卜勒行星運動三大定律與萬有引力平方反比關係",
      curriculumDesc: "以牛頓運動定律結合萬有引力解釋克卜勒定律，定性與比例推論衛星軌道半徑、週期與速率關係。",
      examLogic: "多考比例關係（T² ∝ r³、面積速率守恆），不考繁複微積分，常結合探測衛星或潮汐引力情境。",
      crossLink: "跨地科（日月引潮力、太陽系行星運動）",
      mockRefs: [4, 37]
    },
    {
      id: "phy-4", subject: "physics", subjectName: "物理",
      code: "PBa-Vc-1 / PBa-Vc-2 / PBa-Vc-4",
      unit: "能量的形式與轉換",
      concept: "功與能量轉換、力學能與總能量守恆、發電效率與質能互換",
      curriculumDesc: "分析重力位能、動能、熱能、電能之轉換與能量守恆；理解發電轉換效率與核反應 ΔE = Δmc²。",
      examLogic: "115 潮汐發電站、113 電冰箱熱機與冷媒、112 水力取代燃煤皆為高頻能源轉換計算與圖表題。",
      crossLink: "跨地科（潮汐與再生能源）、跨化學（燃燒熱與核能）",
      mockRefs: [5, 38, 39, 40]
    },
    {
      id: "phy-5", subject: "physics", subjectName: "物理",
      code: "PKa-Vc-1 / PKa-Vc-2",
      unit: "波動、光學與聲音",
      concept: "波速公式 v=fλ、折射定律、干涉繞射與都卜勒效應",
      curriculumDesc: "理解波的傳播、疊加干涉、不同介質折射率變化及波源與觀察者相對運動造成的頻率偏移。",
      examLogic: "111 以都卜勒效應測血流速（跨生物）、110 考漸變密度溶液光線彎折，重觀念圖像化。",
      crossLink: "跨生物（超音波血流診斷）、跨地科（星系紅移、地震波速）",
      mockRefs: [6, 9]
    },
    {
      id: "phy-6", subject: "physics", subjectName: "物理",
      code: "PKc-Vc-2 / PKc-Vc-3 / PKc-Vc-5",
      unit: "電與磁的統一",
      concept: "電流磁效應、法拉第電磁感應定律、冷次定律與電磁波譜",
      curriculumDesc: "掌握載流導線磁場、磁通量變化產生感應電流（抵抗變化方向），以及馬克士威電磁波頻率波長排序。",
      examLogic: "物理最高頻單元！113 考磁鐵管內等速下落之渦電流變因分析；115 延伸至極紫外光電磁波段。",
      crossLink: "跨地科（遙測波段、大氣對電磁波吸收窗）",
      mockRefs: [7, 8, 42]
    },
    {
      id: "phy-7", subject: "physics", subjectName: "物理",
      code: "PKd-Vc-1 / PKd-Vc-2 / PKd-Vc-3 / PKd-Vc-5",
      unit: "量子現象",
      concept: "光子能量 E=hc/λ、光電效應底限頻率、原子能階躍遷與波粒二象性",
      curriculumDesc: "理解光能量子化、光電子最大動能取決於入射光頻率而非光強、線狀光譜對應能階差，及微觀粒子波動性。",
      examLogic: "114、115 連續重磅入題（半導體 EUV 光源、量子點能隙與發光波長），已躍升為鑑別度指標考點。",
      crossLink: "跨化學（原子光譜、量子點奈米材料能隙發光）",
      mockRefs: [8, 9, 41, 42, 43, 44]
    },

    // 化學
    {
      id: "che-1", subject: "chemistry", subjectName: "化學",
      code: "CAa-Vc-2 / CAa-Vc-3 / CAa-Vc-4",
      unit: "物質組成與週期性",
      concept: "原子說、定比／倍比定律、元素週期表規律與同位素",
      curriculumDesc: "運用質子／中子／電子數判斷同位素與離子，依週期表推論同族化學性質相似性與原子序排列。",
      examLogic: "常結合核反應、放射性同位素定年（跨地科）或新興元素材料組成進行概念整合。",
      crossLink: "跨物理（原子核結構）、跨地科（放射性定年法）",
      mockRefs: [10, 16]
    },
    {
      id: "che-2", subject: "chemistry", subjectName: "化學",
      code: "CAb-Vc-1 / CCa-Vc-2 / CCb-Vc-1",
      unit: "物質狀態、分離與化學鍵",
      concept: "三相圖、混合物分離（蒸餾／萃取／層析）、離子／共價／金屬鍵與膠體",
      curriculumDesc: "依熔沸點、極性與溶解度選擇分離純化技術，並由鍵結類型推論導電性、熔點高低與膠體廷得耳效應。",
      examLogic: "115 考奈米量子點膠體廷得耳效應與香蕉鉀鹽分離；108/110 考濾紙層析 Rf 值與萃取器操作。",
      crossLink: "跨物理（光散射、相變潛熱）、跨生物（色素層析）",
      mockRefs: [11, 12, 43]
    },
    {
      id: "che-3", subject: "chemistry", subjectName: "化學",
      code: "CJa-Vc-2 / CJa-Vc-3 / CBa-Vc-1",
      unit: "化學反應計量與反應熱",
      concept: "化學反應式平衡、莫耳計量、限量試劑與放熱／吸熱能量圖",
      curriculumDesc: "依原子不滅平衡係數，計算產物莫耳數與質量；由反應物與產物位能差判斷吸放熱與 ΔH 正負號。",
      examLogic: "幾乎每屆必考，113–115 常見於混合題非選計算（結合產率、純度或減碳計量），需注意有效邏輯推導。",
      crossLink: "跨物理（能量守恆與熱功當量）、跨地科（CO₂ 排放計量）",
      mockRefs: [13, 17, 44]
    },
    {
      id: "che-4", subject: "chemistry", subjectName: "化學",
      code: "CJb-Vc-2 / CJb-Vc-3 / CJd-Vc-2 / CJd-Vc-3",
      unit: "水溶液、溶解度與酸鹼反應",
      concept: "溶解度曲線判讀、體積莫耳濃度、pH=-log[H⁺] 與酸鹼中和",
      curriculumDesc: "分析溫度對溶解度影響與析出量計算，理解阿瑞尼斯酸鹼定義、稀釋與中和後 pH 變化。",
      examLogic: "115 考鉀鹽溶解度與沉澱判斷；112–114 頻繁以表格／曲線考驗濃度稀釋與海洋酸化 pH 換算。",
      crossLink: "跨地科（海水碳酸平衡與海洋酸化）、跨生物（酵素最適 pH）",
      mockRefs: [14, 15, 54, 55]
    },
    {
      id: "che-5", subject: "chemistry", subjectName: "化學",
      code: "CJc-Vc-1 / CJc-Vc-2 / CJc-Vc-3",
      unit: "氧化還原與電化學",
      concept: "電子轉移判斷氧化劑／還原劑、常見化學電池（鋰／燃料電池）",
      curriculumDesc: "以得失電子與氧化數變化辨別氧化還原反應，分析電池正負極反應與再生能源儲能應用。",
      examLogic: "114 光觸媒氧化分解有機物、111 碳循環氧化還原、109 氧化劑判斷均屬高頻核心。",
      crossLink: "跨物理（電流與電位差）、跨生物（光合與呼吸電子傳遞）",
      mockRefs: [16, 18, 45]
    },
    {
      id: "che-6", subject: "chemistry", subjectName: "化學",
      code: "CJe-Vc-1 / CNc-Vc-1",
      unit: "反應速率與綠色永續化學",
      concept: "濃度、溫度、催化劑、接觸面積對反應速率影響與綠色化學原則",
      curriculumDesc: "由實驗濃度—時間曲線比較反應速率，探討催化劑降低活化能途徑，並評估能源與環保永續性。",
      examLogic: "114 光觸媒降解實驗、113 能源素養均以「實驗變因＋速率圖表」形式出現於第貳部分混合題。",
      crossLink: "跨探究與實作（pe 變因控制、pa 速率斜率分析）",
      mockRefs: [17, 18, 45, 46, 47, 48]
    },

    // 生物
    {
      id: "bio-1", subject: "biology", subjectName: "生物",
      code: "BDa-Vc-1 / BDa-Vc-2",
      unit: "細胞的構造與功能",
      concept: "原核 vs 真核細胞差異、雙層／單層／無膜胞器功能與顯微測量",
      curriculumDesc: "比較原核與真核細胞構造，連結胞器分工（核糖體、內質網、高基氏體、粒線體、葉綠體）與細胞機能。",
      examLogic: "114 葉片表皮細胞顯微觀察與作圖、113 細胞胞器分工，考驗將構造特徵對應實驗結果。",
      crossLink: "跨化學（磷脂雙層膜極性、滲透壓）",
      mockRefs: [19, 20, 25]
    },
    {
      id: "bio-2", subject: "biology", subjectName: "生物",
      code: "BDa-Vc-3 / BDa-Vc-4",
      unit: "細胞能量代謝與細胞週期",
      concept: "ATP 能量通貨、光合作用與呼吸作用、有絲分裂 vs 減數分裂",
      curriculumDesc: "掌握光合與呼吸作用場所與能量流向；辨識細胞週期各階段 DNA 含量與同源染色體分離／姊妹染色分體分離。",
      examLogic: "115 細胞分裂時期判讀、114 有絲與減數分裂比較；常配合染色體顯微圖或 DNA 含量折線圖出題。",
      crossLink: "跨化學（氧化還原、碳水化合物轉換）",
      mockRefs: [21, 22, 26]
    },
    {
      id: "bio-3", subject: "biology", subjectName: "生物",
      code: "BGa-Vc-1 / BGa-Vc-3 / BGa-Vc-4",
      unit: "生殖與遺傳法則",
      concept: "孟德爾分離律與獨立分配律、染色體學說、性聯遺傳與譜系分析",
      curriculumDesc: "由親代與子代性狀比例反推基因型，並利用家族譜系圖判斷顯隱性、體染色體或性聯遺傳模式。",
      examLogic: "幾乎年年出題，113 結合孟德爾比例推論，常融入機率計算與反證排除法。",
      crossLink: "跨數學（條件機率與期望比例檢定）",
      mockRefs: [23, 27]
    },
    {
      id: "bio-4", subject: "biology", subjectName: "生物",
      code: "BGa-Vc-5 / BGa-Vc-6",
      unit: "分子遺傳學與基因表現",
      concept: "DNA 複製、轉錄、轉譯（中心法則）、基因突變與基因表現調控",
      curriculumDesc: "理解核酸配對原則（A-T/U、C-G）、密碼子轉譯為多肽鏈，以及不同細胞因基因調控表現不同蛋白質。",
      examLogic: "115 基因調控機制、112 病毒基因轉移與表現，常搭配表觀數據或突變序列比對出題。",
      crossLink: "跨化學（氫鍵配對與蛋白質結構）",
      mockRefs: [24, 27, 50, 51, 52]
    },
    {
      id: "bio-5", subject: "biology", subjectName: "生物",
      code: "BGb-Vc-2 / BGb-Vc-3 / BGb-Vc-4 / BGb-Vc-5",
      unit: "演化論與支序系統學",
      concept: "達爾文天擇說、同源／同功構造、分子親緣演化樹（支序圖）判讀",
      curriculumDesc: "運用共同祖先與衍生性狀概念判讀親緣關係樹，理解分子序列差異數如何重建演化分支與生物多樣性。",
      examLogic: "114、115 連兩年強打「支序圖判讀」！切忌誤判葉節點排列順序，應看「最近共同祖先節點」。",
      crossLink: "跨地科（地質年代化石層序、大陸漂移隔離演化）",
      mockRefs: [25, 26, 49, 50, 56]
    },

    // 地球科學
    {
      id: "ear-1", subject: "earth", subjectName: "地球科學",
      code: "EFb-Vc-1 / EFb-Vc-2",
      unit: "天文觀測與宇宙",
      concept: "恆星周日／周年視運動、星等亮度、黑體輻射色溫與宇宙膨脹紅移",
      curriculumDesc: "區分地球自轉（周日）與公轉（周年）造成的星空變化，由恆星光譜顏色推論表面溫度與距離尺度。",
      examLogic: "115 以天文單元開場；常結合台灣緯度觀星仰角、視星等與絕對星等比較及黑體峰值波長。",
      crossLink: "跨物理（電磁波譜、都卜勒效應、萬有引力）",
      mockRefs: [28, 29, 34]
    },
    {
      id: "ear-2", subject: "earth", subjectName: "地球科學",
      code: "EIa-Vc-1 / EIa-Vc-2 / EIa-Vc-3 / EIa-Vc-4",
      unit: "固體地球與板塊構造",
      concept: "聚合／張裂／錯動板塊邊界、台灣地質構造、地層事件排序與地震波",
      curriculumDesc: "辨識三大板塊邊界之地震深度、火山與斷層類型，利用 P/S 波走時差定位震央並推論台灣造山與海嘯成因。",
      examLogic: "115 考地震海嘯預警、114 考地層東傾／西傾判斷、112 考隱沒帶震源剖面，重視立體空間轉換。",
      crossLink: "跨物理（縱波／橫波波速差、能量釋放規模）",
      mockRefs: [30, 31, 35]
    },
    {
      id: "ear-3", subject: "earth", subjectName: "地球科學",
      code: "EFa-Vc-3 / EIb-Vc-1～EIb-Vc-6",
      unit: "大氣結構與天氣變化",
      concept: "大氣垂直分層、飽和蒸氣壓與相對濕度、絕熱升降溫與天氣圖判讀",
      curriculumDesc: "分析氣溫與飽和水氣壓關係、乾濕球溫度計、空氣上升膨脹降溫成雲，以及氣壓梯度力／科氏力／摩擦力與颱風風場。",
      examLogic: "114 乾濕球溫度計與颱風路徑修正、112 相對濕度計算；必須能直接從溫壓曲線與地面天氣圖判讀。",
      crossLink: "跨物理（理想氣體絕熱膨脹、力學受力平衡）",
      mockRefs: [32, 35, 36]
    },
    {
      id: "ear-4", subject: "earth", subjectName: "地球科學",
      code: "EFa-Vc-4 / EFa-Vc-5 / EIb-Vc-7",
      unit: "海洋環境與海氣交互作用",
      concept: "海水溫鹽深剖面（混合層／斜溫層）、潮汐週期與聖嬰／反聖嬰現象",
      curriculumDesc: "判讀表層鹽度收支與深海溫度分布，分析日月引潮力造成之大潮小潮，以及赤道太平洋東風減弱引發之聖嬰異常。",
      examLogic: "115 結合潮汐站發電數據、113 聖嬰現象圖表、112/110 潮汐週期與海洋剖面，跨科整合度最高。",
      crossLink: "跨物理（引潮力與位能轉換）、跨生物（湧升流與漁場／珊瑚白化）",
      mockRefs: [33, 37, 38, 53, 55]
    },
    {
      id: "ear-5", subject: "earth", subjectName: "地球科學",
      code: "ENa-Vc-2 / ENb-Vc-1～ENb-Vc-4",
      unit: "全球氣候變遷與永續發展",
      concept: "多重時間尺度氣候變遷、溫室效應增強、冰期海平面變化與減緩調適",
      curriculumDesc: "區分自然長期氣候週期與近百年人為溫室氣體導致之快速暖化，並評估碳循環、海洋酸化與永續調適策略。",
      examLogic: "111–115 幾乎每屆壓軸跨科題材！常結合全球平均氣溫距平、CO₂ 濃度與生態系衝擊進行綜合論證。",
      crossLink: "跨化學（CO₂ 溶水呈酸性與碳計量）、跨生物（生態系碳循環與物種適應）",
      mockRefs: [34, 36, 53, 54, 55, 56]
    },

    // 探究與實作
    {
      id: "inq-1", subject: "inquiry", subjectName: "探究與實作",
      code: "po-V / pe-V / pa-V / pc-V",
      unit: "自然科學探究與實作四歷程",
      concept: "觀察定題、變因控制與對照組設計、數據趨勢判讀與科學論證表達",
      curriculumDesc: "能從實驗情境辨識操縱／控制／應變變因，從多張圖表提取定量規律、指出實驗限制，並以精準科學術語撰寫結論。",
      examLogic: "占新課綱學測總分約 20%～30%，集中於第貳部分 5 大混合題組與 8 題非選擇手寫題，是頂標（13 級分）決勝核心。",
      crossLink: "橫跨物理、化學、生物、地科四大領域",
      mockRefs: [39, 40, 44, 46, 47, 48, 51, 52, 55, 56]
    }
  ],

  // 108 課綱深度分析：跨四科＋探究實作「已考頻率與易命題主題」總排行榜（共 24 大主題）
  frequencyRanking: [
    {
      rank: 1, subject: "inquiry", subjectName: "探究與實作", tier: "S+",
      topic: "分析與發現：多圖表數據轉譯、趨勢線擬合與因果推論",
      code: "pa-V（分析與發現）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "每年 8～12 題融入（約占 15%～20%）",
      heatScore: 99,
      testedExamples: "115 年全卷高達 50 個圖表；114 年平滑曲線手繪與線性趨勢；112 年氣候機率分布圖",
      nextLikelyAngle: "跨 2～3 張圖表交叉比對、誤差棒判讀、由散點圖手繪最佳趨勢線並推算物理或化學常數。",
      mockRefs: [2, 14, 22, 30, 39, 47, 55]
    },
    {
      rank: 2, subject: "inquiry", subjectName: "探究與實作", tier: "S+",
      topic: "計畫與執行：操縱／控制／應變變因辨識與對照組實驗設計",
      code: "pe-V（計畫與執行）",
      newEraFreq: 5, totalFreq: 7, avgVolume: "每年 4～6 題融入",
      heatScore: 96,
      testedExamples: "113 年磁鐵下落變因與捕蠅草電量；112 年病毒基因轉移對照組；114 年光觸媒條件比較",
      nextLikelyAngle: "抓出「同時改變兩個變因」的無效推論陷阱，或於非選題要求自行設計對照組與回收驗證步驟。",
      mockRefs: [7, 46, 48, 51, 52]
    },
    {
      rank: 3, subject: "biology", subjectName: "生物", tier: "S",
      topic: "遺傳法則、中心法則（DNA／RNA）與基因表現調控",
      code: "BGa-Vc-1～6（生殖與遺傳）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占生物科 28%（約 4 題／年）",
      heatScore: 95,
      testedExamples: "115 年基因調控機制；113 年孟德爾法則；112 年 CMV 病毒基因轉移與表現",
      nextLikelyAngle: "編碼區相同但啟動子調控不同導致表現量差異、轉錄抑制劑對照實驗、性聯遺傳譜系反推。",
      mockRefs: [23, 24, 27, 50, 52]
    },
    {
      rank: 4, subject: "biology", subjectName: "生物", tier: "S",
      topic: "演化理論、支序演化樹（親緣關係圖）與分類系統演變",
      code: "BGb-Vc-1～5（演化與多樣性）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占生物科 26%（約 3.5 題／年）",
      heatScore: 96,
      testedExamples: "115、114 年連續兩年必考「支序圖判讀」；113 年天擇演化；111 年三域與親緣證據",
      nextLikelyAngle: "支序樹節點旋轉不變性、辨別單系群／並系群、結合分子序列（mtDNA／rRNA）重建演化分支。",
      mockRefs: [25, 26, 49, 51]
    },
    {
      rank: 5, subject: "physics", subjectName: "物理", tier: "S",
      topic: "電與磁的統一（電磁感應、渦電流、電流磁效應、電磁波譜）",
      code: "PKc-Vc-1～6（電與磁的統合）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占物理科 24%（約 3.5 題／年）",
      heatScore: 94,
      testedExamples: "115 年電磁波頻段與通訊；113 年磁鐵鋁管等速下落（渦電流）；111 年電磁感應應用",
      nextLikelyAngle: "無線充電／電磁煞車／感應加熱的冷次定律能量流向分析，及各電磁波段於半導體與遙測應用。",
      mockRefs: [7, 8, 42]
    },
    {
      rank: 6, subject: "chemistry", subjectName: "化學", tier: "S",
      topic: "化學反應式平衡、莫耳計量、限量試劑與反應熱（放／吸熱）",
      code: "CJa-Vc-1～3 / CBa-Vc-1（物質反應與能量）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占化學科 24%（約 3.5 題／年）",
      heatScore: 93,
      testedExamples: "115 年硫化鋅量子點製程計量；113 年非選計量計算；110 年莫耳燃燒熱與赫斯定律",
      nextLikelyAngle: "結合碳捕捉減碳計量、反應實際產率、水溶液濃度莫耳數推算與能量位能圖判讀。",
      mockRefs: [13, 17, 44]
    },
    {
      rank: 7, subject: "earth", subjectName: "地球科學", tier: "S",
      topic: "固體地球、板塊構造、臺灣地質構造與地震／海嘯防災",
      code: "EIa-Vc-1～4（地表與地殼變動）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占地科 24%（約 3.5 題／年）",
      heatScore: 94,
      testedExamples: "115 年地震與海嘯預警系統；114 年東傾西傾地層立體判讀；112 年隱沒帶震源剖面",
      nextLikelyAngle: "P 波與 S 波走時曲線換算即時預警秒數、臺灣東北與南部雙向隱沒帶比較、斷層與地層傾角空間推理。",
      mockRefs: [30, 31, 36]
    },
    {
      rank: 8, subject: "earth", subjectName: "地球科學", tier: "S",
      topic: "大氣溫壓結構、濕度（飽和水氣／乾濕球）與天氣系統（颱風）",
      code: "EFa-Vc-3 / EIb-Vc-1～6（天氣與大氣變化）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占地科 24%（約 3.5 題／年）",
      heatScore: 92,
      testedExamples: "114 年乾濕球溫度計與颱風路徑修正；112 年相對濕度計算；110 年探空氣球與雨量分布",
      nextLikelyAngle: "乾濕絕熱爬升成雲高度與焚風溫度計算、地面天氣圖三力平衡風向、副高駛流對颱風路徑影響。",
      mockRefs: [32, 35, 36]
    },
    {
      rank: 9, subject: "physics", subjectName: "物理", tier: "S",
      topic: "能量的形式、轉換效率、功與能量守恆（含再生能源／質能互換）",
      code: "PBa-Vc-1～4（能量轉換與守恆）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占物理科 22%（約 3 題／年）",
      heatScore: 92,
      testedExamples: "115 年潮汐觀測站能量轉換與微型核反應器；113 年冰箱冷媒；112 年水力取代燃煤",
      nextLikelyAngle: "將再生能源（潮汐、風力、水力、光電）包裝成實際發電站數據表，考功率單位換算與總轉換效率。",
      mockRefs: [5, 38, 39]
    },
    {
      rank: 10, subject: "chemistry", subjectName: "化學", tier: "S",
      topic: "物質的構造、化學鍵類型與混合物分離純化（層析／萃取／膠體）",
      code: "CAb-Vc-1～3 / CCa-Vc-2 / CCb-Vc-1",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占化學科 21%（約 3 題／年）",
      heatScore: 90,
      testedExamples: "115 年奈米量子點廷得耳效應；114 年鍵結性質表格；108／110 年濾紙層析與萃取",
      nextLikelyAngle: "由熔點與各態導電性表格反推鍵結類型、1～100 nm 奈米膠體性質檢驗與混合物分離步驟設計。",
      mockRefs: [11, 12, 43, 48]
    },
    {
      rank: 11, subject: "earth", subjectName: "地球科學", tier: "S",
      topic: "全球氣候變遷、人為溫室效應與海氣交互作用（聖嬰現象）",
      code: "EIb-Vc-7 / ENb-Vc-1～4（氣候變遷與調適）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占地科 20%（約 3 題／年）",
      heatScore: 93,
      testedExamples: "113 年聖嬰與全球變遷；112 年氣候變遷機率圖；111 年暖化與碳循環跨科題組",
      nextLikelyAngle: "聖嬰年異常高海溫疊加海洋酸化對珊瑚礁的雙重衝擊、區分「減緩」與「調適」政策之科學原理。",
      mockRefs: [34, 53, 54, 55, 56]
    },
    {
      rank: 12, subject: "biology", subjectName: "生物", tier: "S",
      topic: "細胞構造、原核與真核比較、胞器分工與能量代謝（光合／呼吸）",
      code: "BDa-Vc-1～3（細胞構造與代謝）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占生物科 22%（約 3 題／年）",
      heatScore: 89,
      testedExamples: "114 年葉片表皮顯微觀察與生態能量流；113 年細胞胞器；111 年細胞能量代謝",
      nextLikelyAngle: "極端環境原核微生物特徵、分泌蛋白內膜系統追蹤、葉綠體與粒線體晝夜能量轉換比較。",
      mockRefs: [19, 20, 21]
    },
    {
      rank: 13, subject: "physics", subjectName: "物理", tier: "S",
      topic: "力與運動（v-t 圖表、牛頓三大定律、摩擦力與天體萬有引力）",
      code: "PEb-Vc-3～5 / PKb-Vc-1～2（力與運動）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占物理科 20%（約 3 題／年）",
      heatScore: 88,
      testedExamples: "113 年安全氣囊緩衝受力；111 年颱風移動受力；109 年 v-t 圖與動量碰撞",
      nextLikelyAngle: "由 v-t 圖斜率與面積求碰撞緩衝平均力、靜摩擦力 vs 動摩擦力迷思、克卜勒第三定律衛星比例。",
      mockRefs: [2, 3, 4]
    },
    {
      rank: 14, subject: "chemistry", subjectName: "化學", tier: "S",
      topic: "水溶液反應：溶解度曲線、沉澱分離、體積莫耳濃度與酸鹼 pH",
      code: "CJb-Vc-1～3 / CJd-Vc-1～3（溶液與酸鹼）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占化學科 18%（約 2.5 題／年）",
      heatScore: 89,
      testedExamples: "115 年香蕉鉀鹽與沉澱表；112 年溶解度推論；110 年酸鹼指示劑",
      nextLikelyAngle: "雙鹽冷卻再結晶析出質量計算、稀釋加中和後 pH 對數換算、海水 pH 下降與 [H⁺] 倍數換算。",
      mockRefs: [14, 15, 54]
    },
    {
      rank: 15, subject: "physics", subjectName: "物理", tier: "A+",
      topic: "量子現象（光子能量、光電效應、原子能階躍遷、波粒二象性）",
      code: "PKd-Vc-1～6（量子現象）",
      newEraFreq: 5, totalFreq: 7, avgVolume: "占物理科 16%（近兩年飆升！）",
      heatScore: 95,
      testedExamples: "115 年半導體 EUV 光源與汞原子能階；114 年量子高占比；110 年電子雙狹縫干涉",
      nextLikelyAngle: "結合半導體先進微影（13.5 nm EUV）、量子點能隙發光波長與 E = hc/λ 計算，已成頂標關鍵！",
      mockRefs: [8, 9, 41, 42, 43, 44]
    },
    {
      rank: 16, subject: "inquiry", subjectName: "探究與實作", tier: "A+",
      topic: "討論與傳達：非選擇題科學論證、限制檢討與文字精準表達",
      code: "pc-V（討論與傳達）",
      newEraFreq: 5, totalFreq: 5, avgVolume: "新課綱每年 8～9 題非選（占 32 分）",
      heatScore: 92,
      testedExamples: "111～115 年每年第貳部分壓軸非選擇題（現象解釋、實驗修正、永續政策論述）",
      nextLikelyAngle: "須用「操縱變因→物理／化學／生物機制→結果」三段式因果完整作答，避開空泛敘述以拿滿分。",
      mockRefs: [40, 48, 52, 55, 56]
    },
    {
      rank: 17, subject: "chemistry", subjectName: "化學", tier: "A",
      topic: "氧化還原反應、電子轉移與化學電池（鋰電池／燃料電池）",
      code: "CJc-Vc-1～3（氧化還原與電化學）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占化學科 16%（約 2.5 題／年）",
      heatScore: 87,
      testedExamples: "114 年光觸媒氧化分解有機物；111 年碳循環氧化還原；109 年氧化劑與還原劑",
      nextLikelyAngle: "氫氧燃料電池／儲能電池正負極電子流向、自由基強氧化力分解汙染物等綠色科技整合。",
      mockRefs: [16, 45]
    },
    {
      rank: 18, subject: "earth", subjectName: "地球科學", tier: "A",
      topic: "天文觀測與宇宙（周日周年視運動、星等亮度、黑體色溫與紅移）",
      code: "EFb-Vc-1～2（地球與太空）",
      newEraFreq: 5, totalFreq: 8, avgVolume: "占地科 18%（約 2.5 題／年）",
      heatScore: 86,
      testedExamples: "115 年天文基礎開場；109 年哈伯定律宇宙膨脹；108 年恆星顏色與黑體輻射",
      nextLikelyAngle: "臺灣緯度北極星仰角與恆星提早 4 分鐘成因、表格比較星色（溫度）／視星等／絕對星等與距離。",
      mockRefs: [28, 29, 34]
    },
    {
      rank: 19, subject: "chemistry", subjectName: "化學", tier: "A",
      topic: "綠色化學、有機化合物官能基與諾貝爾獎新興材料／永續能源",
      code: "CNc-Vc-1 / CAb-Vc-3（永續資源與生活化學）",
      newEraFreq: 4, totalFreq: 7, avgVolume: "占化學科 12%（跨科素養熱點）",
      heatScore: 88,
      testedExamples: "115 年諾貝爾量子點與有機分子；114 年光觸媒材料；112 年點擊化學；108 年介面活性劑",
      nextLikelyAngle: "諾貝爾獎新材料（奈米觸媒、金屬有機骨架、碳捕捉）結合原子經濟、氫鍵沸點差異與臺灣再生能源。",
      mockRefs: [18, 43, 45, 56]
    },
    {
      rank: 20, subject: "biology", subjectName: "生物", tier: "A",
      topic: "細胞週期、有絲分裂與減數分裂（染色體套數與 DNA 含量圖）",
      code: "BDa-Vc-4（細胞分裂）",
      newEraFreq: 4, totalFreq: 7, avgVolume: "占生物科 14%（約 2 題／年）",
      heatScore: 85,
      testedExamples: "115 年細胞分裂時期判讀；114 年有絲與減數分裂比較；110 年配子形成",
      nextLikelyAngle: "單核 DNA 含量折線圖（2C→4C→2C→1C）區分同源染色體分離與姊妹染色分體分離時期。",
      mockRefs: [22, 26]
    },
    {
      rank: 21, subject: "earth", subjectName: "地球科學", tier: "A",
      topic: "海洋環境、海水溫鹽深剖面與潮汐觀測（跨物理發電）",
      code: "EFa-Vc-4～5（海洋結構與運動）",
      newEraFreq: 4, totalFreq: 7, avgVolume: "占地科 14%（約 2 題／年）",
      heatScore: 86,
      testedExamples: "115 年潮汐觀測站發電數據；112、110 年潮位站潮汐圖與深海溫壓剖面",
      nextLikelyAngle: "由 24 小時實測潮位圖辨識半日潮、大潮／小潮成因，並與物理重力位能轉換整合命題。",
      mockRefs: [33, 37, 38, 39, 40]
    },
    {
      rank: 22, subject: "chemistry", subjectName: "化學", tier: "B",
      topic: "反應速率曲線與影響變因（濃度、溫度、催化劑、接觸面積）",
      code: "CJe-Vc-1～2（反應速率）",
      newEraFreq: 4, totalFreq: 6, avgVolume: "占化學科 9%（常於混合題現身）",
      heatScore: 83,
      testedExamples: "114 年光觸媒降解速率；111 年反應速率實驗比較",
      nextLikelyAngle: "奈米級 vs 微米級接觸面積對速率影響、從濃度—時間曲線斜率計算區間平均反應速率。",
      mockRefs: [17, 45, 46, 47]
    },
    {
      rank: 23, subject: "physics", subjectName: "物理", tier: "B",
      topic: "波動、光學折射干涉與都卜勒效應",
      code: "PKa-Vc-1～2（波動、光與聲音）",
      newEraFreq: 4, totalFreq: 7, avgVolume: "占物理科 11%（跨科常客）",
      heatScore: 80,
      testedExamples: "111 年都卜勒超音波血流儀（跨生物）；110 年密度漸變溶液光折射",
      nextLikelyAngle: "醫療超音波頻率偏移方向判斷、光波長縮短降低繞射以提升顯微／微影解析度。",
      mockRefs: [6, 9, 42]
    },
    {
      rank: 24, subject: "physics", subjectName: "物理", tier: "B",
      topic: "自然界尺度、SI 基本單位與物理量因次分析",
      code: "PEa-Vc-1～3（尺度與單位）",
      newEraFreq: 4, totalFreq: 6, avgVolume: "占物理科 7%（約 1 題／年）",
      heatScore: 79,
      testedExamples: "114 年能量單位因次換算；112 年微觀核衰變尺度；108 年科學史與尺度",
      nextLikelyAngle: "以新興科技公式（如普朗克常數、電能 kWh、光子能量 eV）考驗 SI 基本單位拆解與數量級估算。",
      mockRefs: [1, 41]
    }
  ],

  // 108 課綱「下屆極易命題」六大跨科熱點雷達
  highPotentialHotspots: [
    {
      title: "半導體先進製程 × 奈米光電材料",
      tags: ["物理 PKd-Vc", "化學 CCb-Vc", "近兩年飆升"],
      whyHot: "114、115 連續兩年大幅拉高量子現象與諾貝爾材料占比（EUV 極紫外光、奈米量子點），緊扣臺灣產業核心。",
      prepTip: "熟練 E = hc/λ（hc ≈ 1240 eV·nm）、粒徑越小能隙越大、膠體廷得耳效應與基本莫耳計量。"
    },
    {
      title: "淨零碳排、再生能源效率與儲能電化學",
      tags: ["物理 PBa-Vc", "化學 CJc-Vc／CNc-Vc", "地科 ENa-Vc"],
      whyHot: "112 水力、113 能源素養、115 潮汐與核能模組年年入題，極適合做成數據表格＋功率計算混合題。",
      prepTip: "掌握功率 W = J/s 換算、轉換效率、氫氧／鋰電池正負極電子流向與碳捕捉限量試劑計算。"
    },
    {
      title: "極端氣候 × 海洋酸化 × 生態系碳循環",
      tags: ["地科 ENb-Vc", "化學 CJd-Vc", "生物 BGb-Vc"],
      whyHot: "108 課綱明定 ENb-Vc-3（人為快速暖化）與 ENb-Vc-4（調適策略），幾乎是每年第貳部分壓軸題組首選。",
      prepTip: "精確連結「聖嬰異常海溫→珊瑚白化」與「pH 降→H⁺ 消耗 CO₃²⁻→阻礙 CaCO₃ 鈣化」，並分清減緩與調適。"
    },
    {
      title: "臺灣在地防災：地震海嘯預警與颱風路徑",
      tags: ["地科 EIa-Vc-4／EIb-Vc-6", "物理 PKa-Vc"],
      whyHot: "114 颱風與地層傾角、115 地震與海嘯預警顯示地科已轉向「真實氣象／地震署觀測數據＋定量推理」。",
      prepTip: "練習從 P/S 波走時曲線算預警秒數、臺灣東北與南部板塊隱沒方向、乾濕球與地形抬升絕熱降溫。"
    },
    {
      title: "分子演化支序圖 × 基因表現調控實驗",
      tags: ["生物 BGb-Vc-4", "生物 BGa-Vc-6", "探究 pe/pa"],
      whyHot: "114、115 連續兩年必考支序圖，搭配基因調控與實驗抑制劑對照組，完全取代死背記憶題。",
      prepTip: "判讀支序樹只看「最近共同祖先節點」、不看左右距離；並能區分結構編碼區與啟動子轉錄調控。"
    },
    {
      title: "多圖表跨頁判讀 × 延伸實驗設計非選題",
      tags: ["探究與實作 pa-V／pe-V／pc-V", "頂標決勝 32 分"],
      whyHot: "115 年全卷突破 50 個圖表，8～9 題非選直接決定 13 級分頂標，考驗快速提取變因與精簡論述力。",
      prepTip: "作答非選時先圈出題目要求的「小題數與單位」，實驗設計題必寫「單一操縱變因＋控制變因＋對照組＋預期判準」。"
    }
  ]
};
