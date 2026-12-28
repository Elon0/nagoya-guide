/* ==========================================================================
   NAGOYA SOLO FIELD GUIDE — Verified 4D3N Route Data, Coffee Backups & Prompts
   ========================================================================== */

window.NAGOYA_GUIDE_DATA = {
  meta: {
    title: "名古屋旅行路书",
    subtitle: "12/18–12/21（HO1389 / HO1390）· 工业遗产 · 精品咖啡 · 白川乡一日团",
    version: "2026.8",
    closureSummary: "周五（12/18）HO1389 19:40 抵名｜周六（12/19）¥620 通票玩市区｜周日（12/20）白川乡一日团（已订）｜周一（12/21）整天宽裕逛吃，HO1390 20:55 返程。"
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
      code: "ROUTE 01 · FRI 12/18 HO1389 ARRIVAL",
      title: "Day 1（周五 12/18）｜HO1389 晚间抵名：进城入住与深夜首餐",
      summary: "吉祥航空 HO1389（上海浦东 T2 16:30 → 中部机场 T1 19:40）晚间落地，过关进城办完入住约 20:45–21:15，名站商场大多已打烊，今晚专注轻松吃顿名古屋名物并早点休息（高岛屋/SHIRO/HANDS 挪至周六荣商圈或周一补买）。",
      transitHint: "HO1389 19:40 落地 T1 → 名铁 μ-SKY 28min 进名站",
      stops: [
        {
          id: "d1-arrival",
          time: "19:40",
          name: "HO1389 落地中部国际机场 T1 & 名铁进城",
          jpName: "吉祥航空 HO1389 → 名鉄ミュースカイ → 名古屋駅",
          category: "landmark",
          hours: "PVG T2 16:30 起飞（15:40 截载）→ 预计 19:14–19:40 抵 NGO T1",
          closed: "无休",
          transit: "过关取行李后乘名铁「μ-SKY」28 分钟直达名铁名古屋站（Suica + ¥450 指定席券）；省钱可乘普通特急（只刷 Suica）",
          tip: "周五无需买市内一日券。机场站自动售票机买 ¥450 指定席券 + 刷 Suica 坐 μ-SKY 最快进城，争取 20:45 前到名站。",
          mapQuery: "Chubu Centrair International Airport Terminal 1"
        },
        {
          id: "d1-checkin",
          time: "20:50",
          name: "名站酒店 Check-in & 轻装出门觅食",
          jpName: "名古屋駅周辺 ホテルチェックイン",
          category: "landmark",
          hours: "高岛屋 / Gate Tower / Bic Camera 20:00–21:00 打烊",
          closed: "无休",
          transit: "名铁名古屋站步行至酒店办理入住",
          tip: "因落地较晚，今晚高岛屋（20:00 关）、Gate Tower Mall / Bic Camera（21:00 关）均已来不及逛，直接放下行李轻装出门吃晚饭即可；SHIRO/HANDS 留到周一 10:00 开门后再逛。",
          mapQuery: "Nagoya Station"
        },
        {
          id: "d1-dinner",
          time: "21:10",
          name: "名站深夜首餐：味仙台湾拉面 / 世界的山将 / 矢场顿",
          jpName: "味仙 JR名古屋駅店 / 世界の山ちゃん / 矢場とん エスカ店",
          category: "food",
          hours: "矢场顿至 22:00（L.O. 21:30）｜味仙至 22:30｜世界的山将至 23:15–24:00",
          closed: "无定休",
          transit: "名站 JR 站内「驿面通」或太阁通口地下街 ESCA 步行 3–5 分钟",
          tip: "按到店时间灵活选：21:15 前赶得上就冲矢场顿铁板味噌猪排；21:15–22:00 推荐 JR 站内「味仙台湾拉面（怕辣点美式アメリカン）」；再晚直接吃营业至深夜的「世界的山将（胡椒手羽先）」配生啤。",
          mapQuery: "Misen JR Nagoya Station"
        },
        {
          id: "d1-midland",
          time: "22:00",
          name: "可选：Midland Square 夜景（赶得上 21:30 前）或便利店早睡",
          jpName: "ミッドランドスクエア スカイプロムナード / コンビニ",
          category: "landmark",
          hours: "Sky Promenade 最晚入场 21:30（22:00 关）｜便利店 24h",
          closed: "无定休",
          transit: "名站樱通口步行 3 分钟",
          tip: "若过关超快在 21:15 前安顿好可先冲 44–46F 露天夜景再吃夜宵；若来不及完全不用强求（明晚有绿洲 21 夜景），顺路在 7-11/Lawson 买点饮用水和明早小食，早点休息备战周六。",
          mapQuery: "Sky Promenade Midland Square Nagoya"
        }
      ],
      backupCoffees: [
        {
          name: "星巴克（JR Gate Tower / 名站周边）",
          area: "名站直通商场内",
          hours: "营业至 22:00",
          note: "晚间抵名后若仍想喝一杯热饮时的稳妥去处（GLITCH / THE CUPS 18:00–19:00 已打烊）。"
        },
        {
          name: "名站 7-11 / Lawson 现磨咖啡",
          area: "名站周边随处可见",
          hours: "24 小时",
          note: "深夜进城最方便的补给，顺手买好次日早上的瓶装水。"
        },
        {
          name: "GLITCH COFFEE NAGOYA（次日早 08:00 开）",
          area: "名站樱通口 · 9h 1F",
          hours: "08:00–18:00",
          note: "今晚已打烊，若周六起得早，可在去丰田馆（09:30 开）前先去喝一杯浅烘手冲！"
        }
      ]
    },

    {
      id: "day2",
      shortLabel: "D2",
      code: "ROUTE 02 · SAT CITY HIGHLIGHTS",
      title: "Day 2（周六 12/19）｜工业原点、精品咖啡、荣商圈与蓬莱轩鳗鱼饭",
      summary: "唯一完整名古屋市区日：上午沉浸丰田织机与汽车产线、步行连逛红砖诺里塔克，午后喝浅烘精品咖啡，下午纵贯荣商圈并在松坂屋吃蓬莱轩鳗鱼饭三吃，傍晚收尾绿洲 21 蓝调夜景。",
      transitHint: "周六买 ¥620/人「ドニチエコきっぷ」（地铁+市巴士+メーグル全包，3趟回本）",
      stops: [
        {
          id: "d2-toyota",
          time: "09:30",
          name: "丰田产业技术纪念馆",
          jpName: "トヨタ産業技術記念館",
          category: "industrial",
          hours: "09:30–17:00（最晚入馆 16:30）",
          closed: "周一休馆（周六正常开放）",
          transit: "名站买好「ドニチエコきっぷ」后乘「メーグル观光巴士」直达门口；或名铁「荣生站」步行 3 分钟",
          tip: "出示当天「ドニチエコきっぷ」可享门票折扣！先看纤维机械馆（G型自动织机真机演示极震撼），再进汽车馆看冲压机与机械臂焊接线。预留 2.5 小时；入口右侧有免费退币式寄存柜。",
          backupCoffee: "馆内 Brick Cafe 可短暂休整，出门向南步行 8 分钟或乘メーグル一站即达诺里塔克园区。",
          mapQuery: "Toyota Commemorative Museum of Industry and Technology Nagoya"
        },
        {
          id: "d2-noritake",
          time: "12:15",
          name: "诺里塔克森林 & 茑屋书店",
          jpName: "ノリタケの森 / AEON MALL 則武新町",
          category: "industrial",
          hours: "园区 09:00–18:00｜工艺中心 10:00–17:00",
          closed: "工艺中心与商店周一休（周六正常开放）",
          transit: "从丰田纪念馆向南步行约 8 分钟或乘「メーグル观光巴士」1 站直达；逛完可乘メーグル或地铁东山线「龟岛站」去荣",
          tip: "出示「ドニチエコきっぷ」同样享工艺中心折扣。明治红砖窑厂与六根烟囱工业质感拉满，逛完直接穿进隔壁 AEON MALL 简单垫肚子（留胃口给傍晚蓬莱轩），顺路打卡 2 层楼高「则武新町 茑屋书店」。",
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
          backupCoffee: "若 TRUNK 周六满座，向南步行 7 分钟至 Q.O.L. COFFEE（久屋大通）备选。",
          mapQuery: "TRUNK COFFEE Takaoka Nagoya"
        },
        {
          id: "d2-sakae-shop",
          time: "15:30",
          name: "荣商圈购物纵轴：LACHIC → 松坂屋 → PARCO",
          jpName: "ラシック / 松坂屋名古屋店 / 名古屋パルコ",
          category: "landmark",
          hours: "LACHIC 11:00–21:00｜松坂屋 10:00–20:00｜PARCO 10:00–21:00",
          closed: "不定休",
          transit: "地铁东山线/名城线「荣站」出站，沿大津通一路向南步行至「矢场町站」",
          tip: "一条直线不走回头路：先逛 LACHIC（日系质感选物与户外潮牌）→ 16:00 左右先上松坂屋南馆 10F 给蓬莱轩取号/看排队情况 → 等位间隙逛松坂屋或隔壁 PARCO（潮牌、黑胶与设计师品牌），完全不浪费时间。",
          mapQuery: "Nagoya PARCO Sakae"
        },
        {
          id: "d2-horaiken",
          time: "17:00",
          name: "あつた蓬莱轩 松坂屋店（炭烤鳗鱼饭三吃）",
          jpName: "あつた蓬莱軒 松坂屋店",
          category: "food",
          hours: "11:00–20:30（L.O. 20:30；周末通常全天营业）",
          closed: "随松坂屋不定休（周六正常营业）",
          transit: "地铁名城线「矢场町站」直通松坂屋南馆 10F；从 LACHIC 步行 4 分钟",
          tip: "不用专程跑热田神宫也能吃到同款百年炭烤「ひつまぶし（鳗鱼饭三吃）」！周六强烈建议 16:00–16:30 提前到 10F 排队/取号，错峰 17:00 入座，吃完刚好去绿洲 21 看蓝调夜景。",
          mapQuery: "Atsuta Horaiken Matsuzakaya Nagoya"
        },
        {
          id: "d2-oasis",
          time: "18:45",
          name: "绿洲 21 & 中部电力 MIRAI TOWER（蓝调夜景）",
          jpName: "オアシス21 / 中部電力 MIRAI TOWER",
          category: "landmark",
          hours: "绿洲21水之宇宙船 10:00–21:00｜铁塔 10:00–21:00",
          closed: "铁塔每年维护休 2 天",
          transit: "从松坂屋沿大津通向北步行约 8 分钟（或名城线坐 1 站至「荣站」直通）",
          tip: "特意排在傍晚入夜时刻：上免费开放的绿洲 21 玻璃屋顶看水幕倒影与亮灯的 MIRAI TOWER 同框，比白天震撼十倍。拍完夜景回酒店早点休息，准备明天 8 点白川乡一日团。",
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
      code: "ROUTE 03 · SUN 12/20 SHIRAKAWA-GO (BOOKED)",
      title: "Day 3（周日 12/20）｜白川乡合掌村 & 飞驒高山 一日团（已订）",
      summary: "已预订省心跟团线：早起在名站集合上车，一天串联飞驒高山三町古街与世界遗产白川乡合掌村，大巴上安心补觉，傍晚返回名站轻松吃晚饭。",
      transitHint: "名站往返旅游大巴（已订团，以确认单集合点为准）",
      stops: [
        {
          id: "d3-bus-depart",
          time: "08:00",
          name: "名站集合 & 白川乡一日团大巴出发（已预订）",
          jpName: "名古屋駅 集合場所（確認書参照）",
          category: "landmark",
          hours: "通常 07:45–08:30 集合发车（严格以确认单时间为准）",
          closed: "✅ 已预订（出发前核对集合点与导游举牌）",
          transit: "从名站周边酒店步行直达确认单指定集合点（多为太阁通口/西口）",
          tip: "提前 15 分钟到达核对导游举牌，顺路在便利店买好早餐、热饮与小零食。去程车程约 2.5 小时，带好耳机/颈枕在大巴上补觉。",
          backupCoffee: "出发前在名站中央大厅星巴克或 7-11 / Lawson 买带盖热咖啡上车最稳妥。",
          mapQuery: "Nagoya Station Taiko-dori Exit"
        },
        {
          id: "d3-takayama",
          time: "10:45",
          name: "飞驒高山 · 三町古街（小京都漫步与飞驒牛）",
          jpName: "飛騨高山 古い町並み（上三之町）",
          category: "food",
          hours: "商铺多为 09:30–17:00（跟团通常停留 1.5–2 小时）",
          closed: "无定休（部分老铺不定休）",
          transit: "旅游大巴直达高山停车点，步行 5–8 分钟进入上三之町古街",
          tip: "江户黑木格子町屋保存完好，独行边走边吃效率极高：必试现炙「飞驒牛寿司（こって牛）」、飞驒牛串、味噌五平饼；若时间充裕可顺路看高山阵屋或买清酒试饮。",
          backupCoffee: "古街周边「FALO COFFEE ROASTERS」口碑极佳，适合买杯手冲带走边逛边喝。",
          mapQuery: "Sanmachi Suji Takayama"
        },
        {
          id: "d3-shirakawago",
          time: "13:30",
          name: "白川乡合掌造聚落 & 城山天守阁展望台",
          jpName: "白川郷 合掌造り集落 / 城山天守閣展望台",
          category: "landmark",
          hours: "村落全天开放｜和田家等民居 09:00–17:00（跟团通常停留 2–2.5 小时）",
          closed: "无休",
          transit: "大巴从高山约 50 分钟直达白川乡せせらぎ公园停车场，走过「相逢桥」入村",
          tip: "黄金动线：下车先直奔「城山展望台」（坐接驳巴士 200 円或步行上坡 15 分钟）俯拍明信片全景 → 下山细逛「和田家」茅草屋内部与经典三小屋机位。山区比名古屋低 5–8°C，备好防风保暖外套与防滑鞋。",
          backupCoffee: "村内「落人（Ochiudo）」围炉里炭火咖啡氛围独特，或来一支飞驒牛奶霜淇淋。",
          mapQuery: "Shirakawa-go Ogimachi Village"
        },
        {
          id: "d3-return-dinner",
          time: "18:30",
          name: "返回名古屋站 & 弹性晚餐（手羽先 / 名站美食）",
          jpName: "名古屋駅 帰着・世界の山ちゃん 名駅周辺",
          category: "food",
          hours: "通常 18:00–19:30 返抵名站｜餐厅多营业至 22:00–23:00",
          closed: "无定休",
          transit: "一日团大巴在名站太阁通口解散，直接步行进名站商圈或回酒店",
          tip: "周日傍晚高速偶有返程车流（可能晚到 20–40 分钟），当晚不建议约死卡时间的预约制餐厅。下车直接在名站吃「世界的山将（胡椒手羽先）」配生啤，或补吃 Day 1 没吃到的矢场顿/味仙，早点休息。",
          mapQuery: "Sekai no Yamachan Nagoya Station"
        }
      ],
      backupCoffees: [
        {
          name: "FALO COFFEE ROASTERS",
          area: "飞驒高山 · 古街附近步行可达",
          hours: "10:00–17:00（不定休）",
          note: "高山当地高分独立烘焙咖啡馆，逛古街时顺路外带一杯浅中烘手冲。"
        },
        {
          name: "落人（Ochiudo）",
          area: "白川乡合掌村内",
          hours: "10:30–17:00（不定休）",
          note: "合掌造老屋内的围炉里咖啡馆，可自选喜欢的日本手工咖啡杯喝炭火手冲。"
        },
        {
          name: "猿田彦珈琲 / THE CUPS MEIEKI",
          area: "名古屋站周边（返程后）",
          hours: "THE CUPS 至 19:00｜名站连锁至 22:00",
          note: "傍晚大巴回到名站后想喝杯热饮解乏时的稳妥去处。"
        }
      ]
    },

    {
      id: "day4",
      shortLabel: "D4",
      code: "ROUTE 04 · MON 12/21 HO1390 (20:55)",
      title: "Day 4（周一 12/21）｜Morning、四间道与本丸御殿、名站扫货 & HO1390 返程",
      summary: "返程 HO1390 晚 20:55 才起飞，周一白天超级宽裕！睡到自然醒吃 Morning 早餐，从容连逛四间道 + 名古屋城本丸御殿，午后在名站补齐伴手礼与车载香薰，15:45 出发去机场刚好卡在 17:00 闭馆前看完波音 787 再吃晚饭登机。",
      transitHint: "15:45 名站乘 μ-SKY 赴机场 → 16:20 看 787 → 20:55 HO1390 起飞",
      stops: [
        {
          id: "d4-morning",
          time: "08:30",
          name: "名古屋 Morning 早餐：Coffee House Kako（花车本店）",
          jpName: "コーヒーハウス かこ 花車本店",
          category: "coffee",
          hours: "07:00–16:30（Morning 至 11:00）",
          closed: "不定休（周一通常营业）",
          transit: "退房后把行李寄存酒店，步行约 10 分钟或樱通线「国际中心站」3号口步行 3 分钟",
          tip: "返程是晚班机完全不用赶早！周一工作日 8:30 排队比周末少一半，点杯自家烘焙手冲 + 招牌「香缇红豆果酱吐司」，吃完步行 5 分钟进四间道。",
          backupCoffee: "若临时休店或排队过长，直接步行 6 分钟去「Konparu（コンパル）」或「BUCYO COFFEE（07:15 开门，无定休）」。",
          mapQuery: "Coffee House Kako Hanaguruma Nagoya"
        },
        {
          id: "d4-shikemichi",
          time: "10:00",
          name: "四间道 & 圆顿寺老街 → 名古屋城「本丸御殿」",
          jpName: "四間道・円頓寺商店街 / 名古屋城 本丸御殿",
          category: "landmark",
          hours: "四间道全天｜名古屋城 09:00–16:30（本丸最晚 16:00）",
          closed: "名古屋城周一正常开放（天守阁封闭，本丸御殿正常开放）",
          transit: "从 Kako 步行 5 分钟逛四间道，再向北步行 15 分钟（或地铁 1 站）直达名古屋城",
          tip: "晚班机红利：不用二选一，两个都能从容逛完！先拍周一几乎没人的四间道江户白墙土藏，再进名古屋城「本丸御殿」看桧木榫卯与金箔障壁画（约 1.5 小时）。",
          mapQuery: "Honmaru Palace Nagoya Castle"
        },
        {
          id: "d4-souvenir",
          time: "13:00",
          name: "名站午餐 & 集中扫货：高岛屋 B1 伴手礼 / HANDS / SHIRO / Bic Camera",
          jpName: "ジェイアール名古屋タカシマヤ / ハンズ / SHIRO / グランドキヨスク",
          category: "food",
          hours: "高岛屋 & HANDS & SHIRO 10:00–20:00｜Gift Kiosk 07:00–21:00",
          closed: "无定休",
          transit: "回名站吃午饭并一站买齐（留足 2.5 小时，15:30 回酒店取行李）",
          tip: "把周五晚赶不上的名站购物全部补齐：高岛屋 B1 买老铺和果子/坂角/桂新堂/伊势赤福饼（保质期 2–3 天今天买最新鲜）；高岛屋 5–10F HANDS & Gate Tower 6F SHIRO 补买车载香薰；Gift Kiosk 买限定零食。逐项对照底部「清单 → 伴手礼 / 车载香薰」打勾！",
          mapQuery: "JR Nagoya Takashimaya"
        },
        {
          id: "d4-flight",
          time: "15:45",
          name: "赴中部机场：波音 787 展馆（17:00 闭馆）→ 4F 虾仙贝之里 & HO1390 返程",
          jpName: "フライト・オブ・ドリームズ / えびせんべいの里 / 吉祥航空 HO1390",
          category: "industrial",
          hours: "FLIGHT OF DREAMS 10:00–17:00｜虾仙贝之里 4F 约 08:00–21:00｜HO1390 20:55 起飞（20:10 截载）",
          closed: "无休（周一正常开放）",
          transit: "最晚 15:45 从名铁名古屋站乘「μ-SKY」（28 min，Suica + ¥450；或普通特急只刷 Suica），约 16:15 抵机场",
          tip: "关键卡点：FLIGHT OF DREAMS 17:00 闭馆！16:15 落地机场后先直奔免费看波音 787 初号机（刚好呼应 HO1390 常执飞的 787-9）→ 17:00 去 4F「虾仙贝之里」试吃扫货 + 吃机场晚餐 → 18:45–19:00 办 HO1390 值机托运安检 → 20:55 NGO T1 起飞，22:50 抵上海浦东 T2。",
          mapQuery: "FLIGHT OF DREAMS Chubu Centrair International Airport"
        }
      ],
      backupCoffees: [
        {
          name: "BUCYO COFFEE（名站南）",
          area: "国际中心 / 名站南 · 步行 8 分钟",
          hours: "07:15–17:00（无定休，周一正常开）",
          note: "名古屋红豆小仓吐司朝圣名店，自家烘焙深烘咖啡配黄豆粉吐司绝配，完美替代 Kako。"
        },
        {
          name: "Konparu（コンパル）名站 Sunroad 店",
          area: "名站地下街 Sunroad · 步行 3 分钟",
          hours: "08:00–19:00（Morning 至 11:00）",
          note: "1947 年创立的名古屋吃茶活化石，把热浓缩倒入满杯冰块的自制冰咖啡仪式感满分。"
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
      id: "prep-flight",
      text: "往返航班：去程 HO1389（12/18 16:30→19:40）｜返程 HO1390（12/21 20:55→22:50）",
      note: "均为上海浦东 T2 ↔ 名古屋中部机场 T1。去程 15:40 截载；返程 20:10 截载，周一 15:45 从名站出发去机场可顺路赶在 17:00 闭馆前看完波音 787。"
    },
    {
      id: "prep-shirakawago",
      text: "✅ 周日（12/20）白川乡 + 飞驒高山一日团已预订",
      note: "出发前核对电子确认单上的集合时间与名站举牌位置；全天坐大巴用不上地铁一日券，务必带防风保暖外套（山区比名古屋低 5–8°C）。"
    },
    {
      id: "prep-donichi",
      text: "周六（12/19）早上现买 1 张「ドニチエコきっぷ」（¥620/人，两人 ¥1,240）",
      note: "不用提前网购！周六早在名站地铁黄色售票机选英文 → One-Day Pass → Donichi Eco（现金为主，站长室/巴士司机也可买）。地铁+市巴士+メーグル全包，纸票进地铁插卡取回、坐巴士下车向司机亮日期；周五/周一只刷 Suica，不用买券。"
    },
    {
      id: "prep-ic",
      text: "手机绑定 Suica / PASMO（周五、周一直接刷卡）",
      note: "周五、周一活动集中在名站附近步行圈，最多坐一两站地铁，直接刷 Suica 比买 ¥870 平日一日券划算得多。"
    },
    {
      id: "prep-musky",
      text: "机场往返：名铁 μ-SKY（Suica + ¥450 指定席券）或普通特急",
      note: "μ-SKY 28 分钟直达，在机场/名铁站机器买 ¥450 指定席券；想省钱直接坐普通特急（非特别车厢），只刷 Suica 即可。"
    },
    {
      id: "prep-cash",
      text: "备 10,000–15,000 日元现金（含 100 円硬币）",
      note: "买周六黄色售票机一日券（现金为主）、白川乡展望台接驳车（200 円）、高山小吃摊、老牌吃茶店（Kako）及寄存柜用得上。"
    },
    {
      id: "prep-passport",
      text: "随身带护照原件（免税购物必备）",
      note: "名站 Bic Camera、高岛屋、荣 PARCO / 松坂屋、唐吉诃德荣本店满 5,500 日元即可当场退税。"
    },
    {
      id: "prep-bag",
      text: "轻便折叠购物袋 + 10000mAh 充电宝",
      note: "日本商场塑料袋收费；白川乡全天拍照与高强度 Google Maps 导航耗电快。"
    }
  ],

  souvenirList: [
    {
      id: "souv-01",
      badge: "TOP 1",
      text: "虾仙贝之里（えびせんべいの里）",
      note: "榜首必买！中部国际机场 4F 有超大直营店（种类最全、可试吃），混合大包性价比极高。"
    },
    {
      id: "souv-02",
      badge: "TOP 2",
      text: "青柳总本家 青蛙馒头（カエルまんじゅう）",
      note: "名站高岛屋 B1 / Gift Kiosk / 机场有售，小青蛙造型超可爱，红豆馅清甜不腻。"
    },
    {
      id: "souv-03",
      badge: "TOP 3",
      text: "东海寿 小仓红豆吐司夹心饼干",
      note: "名站 Gift Kiosk / 机场必见，独立包装轻便耐放，还原名古屋早餐小仓吐司风味，最适合分同事朋友。"
    },
    {
      id: "souv-04",
      text: "坂角总本铺 虾仙贝「ゆかり」黄金罐",
      note: "名站高岛屋 B1 / 机场免税店，金色铁盒极其体面，虾味浓郁，送长辈或重要客户首选。"
    },
    {
      id: "souv-05",
      text: "小鸡蛋糕（ぴよりん / Piyorin）",
      note: "名站中央大厅专卖店招牌小鸡布丁蛋糕（极易晃塌，建议现吃或买小鸡造型常温点心礼盒带走）。"
    },
    {
      id: "souv-06",
      text: "大须外郎糕（大須ういろ）",
      note: "名古屋代表性传统米粉蒸糕，口感软糯清甜，高岛屋 B1 / 名站手信区有售。"
    },
    {
      id: "souv-07",
      text: "外郎糕最中饼（ういろモナカ）",
      note: "酥脆最中饼壳搭配 Q 弹外郎糕与红豆馅，大须ういろ / 青柳总本家专柜可买。"
    },
    {
      id: "souv-08",
      text: "两口屋是清 羊羹",
      note: "创立于 1634 年的尾张老铺，名站高岛屋 B1 专柜包装雅致，适合配抹茶或手冲。"
    },
    {
      id: "souv-09",
      text: "千成铜锣烧（両口屋是清 千なり）",
      note: "印有丰臣秀吉千成葫芦纹的松软铜锣烧，红豆、抹茶红豆与林檎馅人气最高。"
    },
    {
      id: "souv-10",
      text: "桂新堂 虾饼（炙り焼き）",
      note: "名站高岛屋 B1 专柜，整只车虾压烤造型极精致，礼盒颜值天花板。"
    },
    {
      id: "souv-11",
      badge: "保质期短",
      text: "伊势赤福饼 红豆麻糬（赤福餅）",
      note: "名站高岛屋 B1 / Gift Kiosk 有售，细腻红豆沙裹软糯麻糬。保质期仅 2–3 天，务必 Day 4 临走当天再买！"
    },
    {
      id: "souv-12",
      badge: "名古屋限定",
      text: "Jagariko 手羽先味（じゃがりこ 手羽先味）",
      note: "名古屋限定口味脆薯条，名站 Gift Kiosk / 机场有售。⚠️ 回国前留意包装配料表是否含鸡肉提取物/肉粉（肉类入境有限制）。"
    },
    {
      id: "souv-13",
      badge: "名古屋限定",
      text: "砂糖奶油树 抹茶口味（シュガーバターの木）",
      note: "名古屋地区限定宇治抹茶白巧夹心脆饼！名站高岛屋 / Gift Kiosk / 机场必扫，送人零差评。"
    }
  ],

  carFragranceList: [
    {
      id: "gift-01",
      badge: "¥598 · 经典",
      text: "Air Spencer 罐装 A9 Squash（及同系列）",
      note: "日本车载香薰代名词（青柠苏打），银色小铁罐卖了几十年极有日本味！同价备选：A22 After Shower（2026 榜首 4.4 分）、A42 Pink Shower、A19 Marine Squash、A43 White Musk；想更特别找 A111 金木犀（桂花味）。"
    },
    {
      id: "gift-02",
      badge: "¥798 · 出风口",
      text: "Air Spencer MINI 空调夹（补充装 ¥548）",
      note: "不想放杯架罐子就选出风口夹款，Squash / After Shower / Pink Shower / White Musk 均有。"
    },
    {
      id: "gift-03",
      badge: "¥352 · 送礼首选",
      text: "John's Blend 白麝香挂片 / 玻璃凝胶罐（¥1,100）",
      note: "干净肥皂香，挂片轻薄不占行李最适合送人（推荐搭配一罐 Air Spencer）；玻璃凝胶罐刚好塞杯架。名站 HANDS / 诺里塔克茑屋 / 荣唐吉诃德极易买到。"
    },
    {
      id: "gift-04",
      badge: "¥998 · 3 枚装",
      text: "Carmate Blang Solid 白麝香 / 出风口夹 FR911（¥798）",
      note: "Carmate 招牌线，固态凝胶每颗约用 30 天（3 枚补充装 ¥998）；另有空调夹款 FR911。荣唐吉诃德 24h 可找。"
    },
    {
      id: "gift-05",
      badge: "约 ¥5,500 · 进阶",
      text: "Carmate Blang 喷雾式扩香器",
      note: "USB 供电喷雾，香味浓淡可调，专用精油 ¥1,098–1,318（特浓白麝香 ¥1,318）。货最全在港区 Super Autobacs Nagoya Bay。"
    },
    {
      id: "gift-06",
      badge: "顺路进阶 · 免税",
      text: "SHIRO 车用/室内香氛（约 ¥2,500–4,500）",
      note: "日本国民极简天然香氛，推荐 Savon（皂香）/ White Tea / White Lily，高级不刺鼻。买法：Day 4（周一 10:00 后）名站 Gate Tower Mall 6F 或 高岛屋 3F（支持免税）。"
    },
    {
      id: "gift-07",
      badge: "顺路进阶 · 潮礼",
      text: "APOTHEKE FRAGRANCE（APFR）或 retaW 香氛吊片（约 ¥1,540–2,200）",
      note: "东京独立调香 / 原宿潮流香氛吊片（retaW 推荐 ALLEN 百合 / EVELYN），挂后视镜颜值拉满且超轻。买法：Day 2 荣 LACHIC / PARCO 选物店或诺里塔克茑屋。"
    },
    {
      id: "gift-08",
      badge: "顺路进阶 · 日式木香",
      text: "生活の木 / 中川政七 桧木精油车载扩香（约 ¥1,800–3,000）",
      note: "天然日本吉野桧木/雪松精油配木质出风口夹，自带日式森系高级感。买法：Day 4（周一 10:00 后）名站高岛屋 5–10F HANDS（内设生活の木）或 Day 2 荣 LACHIC。"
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
