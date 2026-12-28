# 名古屋独行路书｜Nagoya Solo Field Guide (4D3N)

面向 **名古屋独行（Solo Travel）** 的极简移动端优先交互式路书 Web App。聚焦 **工业遗产 + 精品咖啡文化 + 商圈地标与购物动线**，零构建依赖，纯静态 HTML/CSS/JS，可直接部署到 Vercel 并在手机端单手使用。

## 核心特性

- **4 天 3 晚无废话地理动线（HO1389 / HO1390 实飞对齐版）**：
  - **Day 1（周五）｜HO1389 晚间抵名**：中部国际机场 T1 名铁 μ-SKY 28min 进城 → 名站酒店入住 → 深夜首餐（味仙台湾拉面 / 世界的山将 / 矢场顿）
  - **Day 2（周六）｜工业原点、精品咖啡与荣商圈**：¥620 周末环保一日券串联丰田产业技术纪念馆 → 诺里塔克森林 & 茑屋书店 → GLITCH / TRUNK 浅烘手冲 → LACHIC / 松坂屋蓬莱轩鳗鱼饭三吃 → 绿洲 21 夜景
  - **Day 3（周日）｜飞驒高山与白川乡合掌村一日团**：名站集合大巴直达高山阵屋古街（飞驒牛）与白川乡世界遗产合掌造聚落 + 荻町城迹展望台 → 返名站晚餐
  - **Day 4（周一）｜晨间咖啡、名站补货与 787 返程**：Coffee House Kako 小仓吐司 Morning → 四间道 / 名古屋城本丸御殿 → 名站高岛屋 & HANDS 伴手礼/车载香薰一站采购 → 中部机场 FLIGHT OF DREAMS（波音 787 初号机）→ HO1390 返程
- **单手友好交互与日式杂志美学**：
  - 温暖和纸米白浅色模式 + 暗暖炭黑胶片深色模式（自动持久化，非阻塞字体加载 0ms 首屏直出）
  - 底部 6 键拇指热区导航（`D1` / `D2` / `D3` / `D4` / `清单` / `工具箱`）
  - 兴趣分类筛选（全部 / 工业遗产 / 精品咖啡 / 商圈地标 / 美食）
  - 休馆日预警徽章、精准换乘站名与步行分钟数、Google Maps 一键导航
- **离线 PWA、无损版本升级与实时 Checklist**：
  - 内置 Service Worker 离线缓存（`sw.js`），飞行模式或白川乡山区隧道断网仍可顺畅查阅与打卡。
  - 智能 `localStorage` 版本合并引擎：路书升级新版本时自动拉取最新官方行程并无损保留用户自定义新增点位。
  - 行前清单、伴手礼 13 选与车载香薰 8 选子面板独立统计完成进度。
- **顺路备选咖啡抽屉**：每日绑定顺路高分备选咖啡店，防排队或突发店休。
- **攻略提纯工具箱**：
  - 内置「视频字幕 / 长笔记 → 名古屋动线 JSON」专用 Gemini Prompt 模板（一键复制）
  - 支持直接粘贴 Gemini 输出的 JSON 数组（自动按 `HH:MM` 时间轴排序插入）、上传/导出 `.json` 备份文件及快速新增点位。

## 文件结构

```text
nagoya-guide/
├── index.html            # 主页面（移动端优先语义化结构、非阻塞字体加载）
├── styles.css            # 日式杂志风格样式与浅/深色主题系统
├── data.js               # 4 天 3 晚真实动线数据、备选咖啡库、三大清单与 Prompt 模板
├── app.js                # 零依赖交互逻辑（版本无损迁移、O(1) 打卡更新、时间轴自动排序）
├── sw.js                 # 零依赖离线 Service Worker（Stale-While-Revalidate）
├── manifest.webmanifest  # PWA 主屏安装清单
├── vercel.json           # Vercel 静态部署与 CSP 安全头配置
├── tests/guide.test.mjs  # Node 内置 node:test 自动化回归测试套件
└── README.md             # 项目与部署说明
```

## 自动化测试

使用 Node.js 内置测试运行器（零 `npm install` 依赖）一键回归校验版本迁移、时间排序、XSS 转义与打卡状态：

```bash
node --test tests/guide.test.mjs
```

## 本地预览

无需安装任何 `node_modules`，直接用任意静态服务器预览：

```bash
# 方式一：Python 内置服务器
python3 -m http.server 8080

# 方式二：Node.js serve
npx serve .
```

打开浏览器访问 `http://localhost:8080` 即可体验（建议使用浏览器开发者工具切换至 `375px` 移动端视口测试单手体验）。

## 一键部署到 Vercel

### 方式 A：通过 Vercel CLI（最快）

```bash
cd nagoya-guide
npx vercel --prod
```

按提示登录并回车确认默认静态项目配置即可获得 HTTPS 手机访问链接。

### 方式 B：通过 GitHub + Vercel 控制台

1. 将本目录推送至 GitHub 仓库。
2. 登录 [Vercel](https://vercel.com/new) 并选择 **Import Git Repository**。
3. **Framework Preset** 保持 `Other`（静态站点），**Build Command** 留空，**Output Directory** 留空（或 `.`）。
4. 点击 **Deploy**，约 10 秒完成上线，可直接通过手机浏览器「添加到主屏幕」作为离线友好的随身路书使用。
