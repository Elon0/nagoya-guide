/* ==========================================================================
   NAGOYA SOLO FIELD GUIDE — Verified 4D3N Route Data, Coffee Backups & Prompts
   ========================================================================== */

window.NAGOYA_GUIDE_DATA = {
  meta: {
    title: "名古屋独行路书",
    subtitle: "工业遗产 · 精品咖啡 · 商圈动线（D1 16:00+ 抵达版）",
    version: "2026.2",
    closureSummary: "Day 1 下午 4 点多抵达仅排名站+夜景，真实完整游玩约 3 天。周一休：丰田馆 / 诺里塔克；周二休：磁浮铁道馆 / 蓬莱轩神宫店。可按出发星期互换 Day 2 与 Day 3。"
  },

  categories: [
    { id: "all", label: "全部" },
    { id: "industrial", label: "工业遗产" },
    { id: "coffee", label: "精品咖啡" },
    { id: "landmark", label: "商圈地标" },
    { id: "food", label: "美食" }
  ],

  days: [
    {
      id: "day1",
      shortLabel: "D1",
      code: "ROUTE 01 · EVENING ARRIVAL",
      title: "Day 1｜16:00+ 抵达：名站落脚、商圈与高空夜景",
      summary: "下午四点多抵达不赶白天的展馆，轻松进城放行李，一口气逛完名站室内商圈、吃首顿名古屋名物并登顶看城景。",
      transitHint: "名铁 μ-SKY 28min 进城 + 名站步行圈",
      stops: [
        {
          id: "d1-arrival",
          time: "16:30",
          name: "中部机场进城 & 酒店 Check-in",
          jpName: "名鉄ミュースカイ → 名古屋駅",
          category: "landmark",
          hours: "μ-SKY 全天约每 30 分钟一班",
          closed: "无休",
          transit: "中部国际机场站乘名铁「μ-SKY」全车指定席 28 分钟直达名铁名古屋站",
          tip: "落地过关取行李后直接刷 IC 卡+买 450 円指定席券进城。强烈建议酒店定在「名站」或「荣」沿线，放下行李轻装出门。",
          backupCoffee: "若刚落地想提神，名站樱通口步行 6 分钟的 GLITCH COFFEE 开到 18:00，或直奔 THE CUPS MEIEKI（至 19:00）。",
          mapQuery: "Nagoya Station"
        },
        {
          id: "d1-meieki",
          time: "17:45",
          name: "名站商圈动线：JR Gate Tower / 高岛屋 / Bic Camera",
          jpName: "JRゲートタワー / ジェイアール名古屋タカシマヤ / ビックカメラ",
          category: "landmark",
          hours: "商场 10:00–21:00｜餐厅层至 23:00",
          closed: "不定休",
          transit: "JR / 名铁 / 地铁「名古屋站」直通，全室内连廊防雨",
          tip: "把不需要早起打卡的购物放在抵达当晚最省白天时间：JR Gate Tower（Loft / Hands / 选物店）→ 穿过中央大道至太阁通口 Bic Camera 西店（相机/电器/药妆一站退税，记得带护照原件）。",
          mapQuery: "JR Gate Tower Nagoya"
        },
        {
          id: "d1-dinner",
          time: "19:30",
          name: "名站独行晚餐：矢场味噌猪排 / 味仙台湾拉面",
          jpName: "矢場とん 名駅エスカ店 / 味仙 JR名古屋駅店",
          category: "food",
          hours: "11:00–22:00（L.O. 21:30）",
          closed: "无定休",
          transit: "名站太阁通口地下街 ESCA 或 JR 站内「驿面通」步行 3 分钟",
          tip: "独行优先选吧台位翻台极快。矢场顿推荐「铁板味噌里脊（鉄板とんかつ）」；嗜辣直接冲味仙「台湾拉面（普通辣已够劲，怕辣点美式アメリカン）」。",
          mapQuery: "Yabaton Esca Nagoya Station"
        },
        {
          id: "d1-midland",
          time: "20:45",
          name: "Midland Square 44–46F 露天夜景（Sky Promenade）",
          jpName: "ミッドランドスクエア スカイプロムナード",
          category: "landmark",
          hours: "11:00–22:00（最晚入场 21:30）",
          closed: "无定休（恶劣天气可能临时关闭）",
          transit: "名站樱通口出站过马路即达（步行 3 分钟）",
          tip: "东海地区最高露天回廊观景台（220 米），无玻璃反光拍夜景极爽。第一晚吃完饭顺路登顶吹风看名古屋全城灯光，早点回酒店养精蓄锐。",
          mapQuery: "Sky Promenade Midland Square Nagoya"
        }
      ],
      backupCoffees: [
        {
          name: "THE CUPS MEIEKI",
          area: "名站南 · 步行 6 分钟",
          hours: "10:00–19:00",
          note: "营业到 19:00，抵达傍晚还来得及喝上一杯名古屋本土精品拿铁。"
        },
        {
          name: "GLITCH COFFEE NAGOYA",
          area: "名站樱通口 · 9h 1F",
          hours: "08:00–18:00",
          note: "若 17:15 前能放完行李，可抢在打烊前喝一杯神级浅烘手冲。"
        },
        {
          name: "猿田彦珈琲 / 星巴克 Reserve（名站周边）",
          area: "名站直通商场内",
          hours: "至 21:00–22:00",
          note: "夜间逛街想补咖啡因时的稳妥选择。"
        }
      ]
    },

    {
      id: "day2",
      shortLabel: "D2",
      code: "ROUTE 02 · INDUSTRY & SAKAE NIGHT",
      title: "Day 2｜工业原点、精品咖啡与荣商圈夜景",
      summary: "第一个完整整天：上午沉浸丰田织机与汽车产线、步行连逛红砖诺里塔克，午后双店浅烘咖啡接力，傍晚纵贯荣商圈与绿洲 21 蓝调夜景。",
      transitHint: "名站北工业闭环 → 地铁东山线至荣",
      stops: [
        {
          id: "d2-toyota",
          time: "09:30",
          name: "丰田产业技术纪念馆",
          jpName: "トヨタ産業技術記念館",
          category: "industrial",
          hours: "09:30–17:00（最晚入馆 16:30）",
          closed: "周一休馆（遇节假日顺延至周二）",
          transit: "名铁名古屋本线「荣生站」步行 3 分钟；或从名站太阁通口步行约 15 分钟",
          tip: "先看纤维机械馆（G型自动织机真机演示极震撼），再进汽车馆看冲压机与机械臂焊接线。预留 2.5 小时；入口右侧有免费退币式寄存柜，轻装逛最爽。",
          backupCoffee: "馆内 Brick Cafe 可短暂休整，出门向南步行 8 分钟即达诺里塔克园区。",
          mapQuery: "Toyota Commemorative Museum of Industry and Technology Nagoya"
        },
        {
          id: "d2-noritake",
          time: "12:15",
          name: "诺里塔克森林 & 茑屋书店",
          jpName: "ノリタケの森 / AEON MALL 則武新町",
          category: "industrial",
          hours: "园区 09:00–18:00｜工艺中心 10:00–17:00",
          closed: "工艺中心与商店周一休",
          transit: "从丰田纪念馆向南步行约 8 分钟直达；地铁东山线「龟岛站」2号口步行 5 分钟",
          tip: "明治时期的红砖窑厂与六根烟囱基座工业质感拉满。逛完红砖馆直接穿进隔壁 AEON MALL 解决午餐，顺路打卡 2 层楼高的「则武新町 茑屋书店」镜面书墙。",
          mapQuery: "Noritake Garden Nagoya"
        },
        {
          id: "d2-glitch",
          time: "14:00",
          name: "GLITCH COFFEE NAGOYA / TRUNK COFFEE 高岳本店",
          jpName: "グリッチコーヒー 名古屋 / トランクコーヒー 高岳本店",
          category: "coffee",
          hours: "GLITCH 08:00–18:00｜TRUNK 09:30–18:00",
          closed: "无定休（以官方 IG 为准）",
          transit: "从诺里塔克步行 14 分钟至 GLITCH；或乘地铁樱通线至「高岳站」2号口步行 5 分钟至 TRUNK",
          tip: "时间紧凑二选一（精力足可全喝）：GLITCH 主打神保町系华丽浅烘品鉴 Flight；TRUNK 是名古屋北欧浅烘标杆 + Origami 折纸滤杯发源地，喝完可直接沿久屋大通步行南下进荣商圈。",
          backupCoffee: "若 TRUNK 满座，向南步行 7 分钟至 Q.O.L. COFFEE（久屋大通）备选。",
          mapQuery: "TRUNK COFFEE Takaoka Nagoya"
        },
        {
          id: "d2-sakae-shop",
          time: "15:45",
          name: "荣商圈购物纵轴：LACHIC → 松坂屋 → PARCO",
          jpName: "ラシック / 松坂屋名古屋店 / 名古屋パルコ",
          category: "landmark",
          hours: "LACHIC 11:00–21:00｜松坂屋 10:00–20:00｜PARCO 10:00–21:00",
          closed: "不定休",
          transit: "地铁东山线/名城线「荣站」出站，沿大津通一路向南步行至「矢场町站」",
          tip: "一条直线不走回头路：LACHIC 偏日系质感选物与户外潮牌；松坂屋适合看高端百货与 B1 食品；PARCO 集中潮牌、黑胶与独立设计师品牌（时间够还可顺路逛白川公园科学馆外景）。",
          mapQuery: "Nagoya PARCO Sakae"
        },
        {
          id: "d2-oasis",
          time: "18:30",
          name: "绿洲 21 & 中部电力 MIRAI TOWER（蓝调夜景）",
          jpName: "オアシス21 / 中部電力 MIRAI TOWER",
          category: "landmark",
          hours: "绿洲21水之宇宙船 10:00–21:00｜铁塔 10:00–21:00",
          closed: "铁塔每年维护休 2 天",
          transit: "从荣十字路口步行 3 分钟直达；地铁「荣站」直通",
          tip: "特意排在傍晚蓝调时刻：上免费开放的绿洲 21 玻璃屋顶看水幕倒影与亮灯的 MIRAI TOWER 同框，比白天震撼十倍。拍完夜景正好在荣附近吃居酒屋或手羽先。",
          mapQuery: "Oasis 21 Nagoya"
        }
      ],
      backupCoffees: [
        {
          name: "Q.O.L. COFFEE",
          area: "久屋大通 / 市役所南 · 步行 4 分钟",
          hours: "09:00–18:00",
          note: "木质极简双层空间，自家烘焙单品豆选项丰富，二楼窗景适合独行歇脚。"
        },
        {
          name: "BASE COFFEE 名駅",
          area: "名站西侧 · 龟岛方向",
          hours: "09:00–18:00（周一休）",
          note: "自家直火烘焙，中深烘平衡度极佳，从诺里塔克出来步行顺路。"
        },
        {
          name: "THE CUPS SAKAE（荣店）",
          area: "矢场町 / 伏见之间",
          hours: "10:00–19:00",
          note: "荣商圈逛街中途补咖啡因的极佳站点。"
        }
      ]
    },

    {
      id: "day3",
      shortLabel: "D3",
      code: "ROUTE 03 · MAGLEV, ATSUTA & OSU",
      title: "Day 3｜磁浮铁道工业、热田鳗鱼饭与大须复古街",
      summary: "第二个完整整天：上午南下新干线与超导磁浮硬核殿堂，午后在热田古林吃炭烤鳗鱼饭三吃，傍晚顺名城线直达大须淘中古与喝咖啡。",
      transitHint: "青波线 → 名铁/名城线 → 上前津（大须）",
      stops: [
        {
          id: "d3-maglev",
          time: "10:00",
          name: "磁浮铁道馆（SCMAGLEV & Railway Park）",
          jpName: "リニア・鉄道館",
          category: "industrial",
          hours: "10:00–17:30（最晚入馆 17:00）",
          closed: "周二休馆（遇节假日顺延至周三）",
          transit: "名古屋站乘「青波线（あおなみ線）」至终点「金城埠头站」步行 2 分钟（24 分钟，支持 IC 卡）",
          tip: "JR东海打造的重工业圣地：入口暗厅直接陈列 C62 蒸汽机车、955 型实验车与 MLX01 超导磁浮实车，主展厅排开 39 辆历代新干线真车。必看日本最大级 HO 轨铁道沙盘。",
          mapQuery: "SCMAGLEV and Railway Park Nagoya"
        },
        {
          id: "d3-port",
          time: "12:45",
          name: "金城埠头水岸 & 港区工业天际线",
          jpName: "金城ふ頭 / 名古屋港",
          category: "landmark",
          hours: "户外水岸全天开放｜商业区 10:00–20:00",
          closed: "无休",
          transit: "磁浮铁道馆出门即达金城埠头水岸",
          tip: "远眺名港三大斜拉桥与集装箱码头吊机群，冷峻海港工业味十足。简单垫点肚子留着胃口给蓬莱轩，乘青波线折返市区。",
          backupCoffee: "金城埠头 Maker's Pier 有咖啡简餐；更推荐回市区热田/大须喝精品豆。",
          mapQuery: "Kinjofuto Station Nagoya"
        },
        {
          id: "d3-atsuta",
          time: "15:00",
          name: "热田神宫 & 蓬莱轩鳗鱼饭三吃",
          jpName: "熱田神宮 / あつた蓬莱軒 神宮店",
          category: "food",
          hours: "神宫全天开放｜蓬莱轩神宫店 11:30–14:30, 16:30–20:30",
          closed: "蓬莱轩神宫店周二及第 2/4 周三休",
          transit: "青波线回名站转名铁至「神宫前站」步行 3 分钟；或地铁名城线「热田神宫传马町站」步行 7 分钟",
          tip: "独行黄金节奏：15:30–16:00 先到蓬莱轩门口取晚市第一批号 → 转身进热田神宫走千年楠木参道、看信长塀 → 16:30 掐点入座吃炭烤「ひつまぶし（鳗鱼饭三吃）」，完美避开 2 小时晚高峰排队。",
          mapQuery: "Atsuta Horaiken Jingu Nagoya"
        },
        {
          id: "d3-osu",
          time: "17:45",
          name: "大须商店街 & KANNON COFFEE",
          jpName: "大須商店街 / カンノンコーヒー 大須",
          category: "coffee",
          hours: "商店街 11:00–19:30｜KANNON COFFEE 11:00–19:00",
          closed: "商店街部分店铺周三休；KANNON 无定休",
          transit: "从「热田神宫传马町站」乘地铁名城线仅 4 站（8 分钟）直达「上前津站」8号口步行 3 分钟",
          tip: "顺路把大须串在热田之后超丝滑！大须是名古屋的“秋叶原+下北泽”混合体：赤门通淘中古相机与电子零件，仁王门通逛古着与大须观音。在 KANNON COFFEE 打烊前喝一杯季节特调拿铁收尾。",
          mapQuery: "KANNON COFFEE Osu Nagoya"
        }
      ],
      backupCoffees: [
        {
          name: "24PILLARS（金山）",
          area: "金山站南口 · 步行 6 分钟（热田去大须途中）",
          hours: "11:00–18:00（周三休）",
          note: "家具工坊兼营的工业风精品咖啡空间，质感极佳，可替代大须咖啡。"
        },
        {
          name: "Kissa Nagaya / 宫宿周边吃茶店",
          area: "热田神宫南门 · 步行 4 分钟",
          hours: "09:00–17:00（不定休）",
          note: "等待蓬莱轩叫号时的绝佳落脚点，传统手冲与静谧老街氛围。"
        },
        {
          name: "GOLPIE COFFEE 川名店",
          area: "地铁鹤舞线川名站（绕路专程）",
          hours: "10:00–19:00（周三休）",
          note: "若行程宽裕想专程买豆，这家是名古屋烘豆冠军级名店。"
        }
      ]
    },

    {
      id: "day4",
      shortLabel: "D4",
      code: "ROUTE 04 · MORNING & BOEING 787",
      title: "Day 4｜Morning 早餐、近代老街与波音 787 收尾",
      summary: "用名古屋灵魂 Morning 早餐唤醒最后一天，按返程航班弹性漫步四间道或本丸御殿，最后在中部机场波音 787 机翼下完成工业闭环。",
      transitHint: "国际中心 → 四间道/名古屋城 → 名铁 μ-SKY 28min 直达机场",
      stops: [
        {
          id: "d4-morning",
          time: "08:00",
          name: "名古屋 Morning 早餐：Coffee House Kako（花车本店）",
          jpName: "コーヒーハウス かこ 花車本店",
          category: "coffee",
          hours: "07:00–16:30（Morning 至 11:00）",
          closed: "不定休",
          transit: "地铁樱通线「国际中心站」3号口步行 3 分钟；名站步行约 10 分钟",
          tip: "体验名古屋独有的「点咖啡送吐司」文化！必点自家烘焙手冲 + 招牌「香缇红豆果酱吐司」，早 8 点前到排队最短。吃完正好步行 5 分钟进四间道。",
          backupCoffee: "若排队超 30 分钟，直接步行 6 分钟去「Konparu（コンパル）」点招牌炸虾三明治与自倒冰咖啡。",
          mapQuery: "Coffee House Kako Hanaguruma Nagoya"
        },
        {
          id: "d4-shikemichi",
          time: "09:30",
          name: "四间道 & 圆顿寺老街 / 名古屋城本丸御殿",
          jpName: "四間道・円頓寺商店街 / 名古屋城 本丸御殿",
          category: "landmark",
          hours: "四间道全天｜名古屋城 09:00–16:30（本丸最晚 16:00）",
          closed: "名古屋城仅年末年初休（天守阁封闭，本丸御殿正常开放）",
          transit: "从 Kako 步行 5 分钟即达四间道；如需去名古屋城可继续向北步行 15 分钟或乘地铁至「名古屋城站」",
          tip: "弹性收尾模块：午后航班就只逛四间道（江户防火土藏白墙与砖瓦仓库，游客极少、出片率极高）；傍晚航班则加逛名古屋城「本丸御殿」，传统桧木榫卯复原工艺极其惊艳。",
          mapQuery: "Shikemichi Preservation District Nagoya"
        },
        {
          id: "d4-souvenir",
          time: "12:00",
          name: "名站伴手礼集中采购（高岛屋 B1 / Gift Kiosk）",
          jpName: "名古屋駅 お土産（タカシマヤ / グランドキヨスク）",
          category: "food",
          hours: "Gift Kiosk 07:00–21:00｜高岛屋 10:00–20:00",
          closed: "无定休",
          transit: "回酒店取行李，在 JR 名古屋站中央大厅 / 高岛屋 B1 一站买齐",
          tip: "闭眼不踩雷清单：① 坂角总本铺「ゆかり」铁盒鲜虾仙贝 ② 青柳总本家外郎糕 ③ 小仓红豆吐司夹心饼干 ④ 顺手带两盒本地烘焙挂耳包。",
          mapQuery: "JR Nagoya Takashimaya"
        },
        {
          id: "d4-flight",
          time: "14:00",
          name: "中部国际机场 FLIGHT OF DREAMS（波音 787 初号机）",
          jpName: "フライト・オブ・ドリームズ（中部国際空港）",
          category: "industrial",
          hours: "10:00–17:00（Flight Park 免费入场）",
          closed: "无休",
          transit: "名铁名古屋站搭乘「μ-SKY」全车指定席 28 分钟直达中部国际机场站，沿连廊步行 5 分钟至展示栋",
          tip: "名古屋工业之行的终极彩蛋！免费近距离仰视波音 787 ZA001 初号机实机、起落架与引擎细节，楼上西雅图主题露台可边俯瞰机身边喝返程前最后一杯咖啡。记得预留至少 90 分钟给值机安检。",
          mapQuery: "FLIGHT OF DREAMS Chubu Centrair International Airport"
        }
      ],
      backupCoffees: [
        {
          name: "Konparu（コンパル）名站 Sunroad 店",
          area: "名站地下街 Sunroad · 步行 3 分钟",
          hours: "08:00–19:00（Morning 至 11:00）",
          note: "1947 年创立的名古屋吃茶活化石，把热浓缩倒入满杯冰块的自制冰咖啡仪式感满分。"
        },
        {
          name: "Nagonoya（なごのや）",
          area: "圆顿寺商店街 · 四间道旁",
          hours: "11:00–18:00（周一休）",
          note: "老牌吃茶西浅间改造的复古咖啡馆，招牌厚玉子烧三明治配手冲极受欢迎。"
        },
        {
          name: "Seattle Terrace（Flight of Dreams 2F）",
          area: "中部国际机场展示栋 2F",
          hours: "10:00–18:00",
          note: "登机前正对波音 787 驾驶舱窗景喝一杯，安静且有充电位。"
        }
      ]
    }
  ],

  prepChecklist: [
    {
      id: "prep-ic",
      text: "手机绑定 Suica / PASMO 或准备实体 IC 卡",
      note: "名古屋地铁、名铁、青波线（去磁浮馆）全部一刷即过，无需逐次买票。"
    },
    {
      id: "prep-closure",
      text: "核对出发星期几，避开核心场馆休馆日",
      note: "周一休：丰田馆 / 诺里塔克；周二休：磁浮馆 / 蓬莱轩神宫店。可灵活互换 Day 2 与 Day 3。"
    },
    {
      id: "prep-musky",
      text: "返程 μ-SKY 机场快线需额外购买指定席券（450円）",
      note: "刷 IC 卡进站后，在名铁站台自助机或官网提前买好指定席（ミューチケット），28 分钟直达机场。"
    },
    {
      id: "prep-cash",
      text: "备 10,000–15,000 日元现金（含 100 円硬币）",
      note: "部分老牌吃茶店（如 Kako / 大须小吃）及展馆退币式寄存柜仅收现金。"
    },
    {
      id: "prep-passport",
      text: "随身带护照原件（免税购物必备）",
      note: "名站 Bic Camera、高岛屋、荣 PARCO / 松坂屋满 5,500 日元即可当场退税。"
    },
    {
      id: "prep-bag",
      text: "轻便折叠购物袋 + 10000mAh 充电宝",
      note: "日本商场塑料袋收费；高强度 Google Maps 导航与拍建筑工业细节耗电快。"
    }
  ],

  geminiPromptTemplate: `你是一名精通日本地理动线规划的「名古屋独行路书提纯专家」。
请将我下面粘贴的【视频字幕 / 长篇攻略笔记 / Wanderlog 清单】提纯为极简、无废话的名古屋行程节点 JSON，方便我直接导入自己的交互式路书 Web App。

【旅行画像】
- 独行（Solo Travel），注重效率、不走回头路、单人吧台友好
- 核心偏好：工业遗产 / 精品咖啡（尤其是浅烘手冲、独立烘焙）/ 商圈地标与购物动线 / 地道美食

【输出要求】
1. 剔除所有情绪废话、打卡滤镜吹捧与重复内容，只保留硬核实用信息。
2. 自动核验并补全常规营业时间、休馆日预警（特别是周一/周二/周三休）、最近地铁站名与步行分钟数。
3. 严格只输出合法的 JSON 数组（不要加多余解释文字），格式如下：

[
  {
    "dayId": "day2",
    "time": "15:30",
    "name": "店铺或景点中文名",
    "jpName": "日文原名",
    "category": "coffee",
    "hours": "10:00–18:00",
    "closed": "周三休（如无则填 无定休）",
    "transit": "地铁名城线「矢场町站」步行 4 分钟",
    "tip": "一句话独行实用贴士、必点单品或避坑点",
    "backupCoffee": "可选：顺路备选咖啡或防排队方案",
    "mapQuery": "Google Maps 精确英文或日文检索词 Nagoya"
  }
]

注：
- dayId 取值："day1" | "day2" | "day3" | "day4"
- category 取值："industrial" | "coffee" | "landmark" | "food"

以下是我的原始素材，请开始提纯：
<<<在此粘贴你的视频字幕、小红书笔记或 Wanderlog 文本>>>`
};
