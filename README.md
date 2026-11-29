# 名古屋独行路书｜Nagoya Solo Field Guide (4D3N)

面向 **名古屋独行（Solo Travel）** 的极简移动端优先交互式路书 Web App。聚焦 **工业遗产 + 精品咖啡文化 + 商圈地标与购物动线**，零构建依赖，纯静态 HTML/CSS/JS，可直接部署到 Vercel 并在手机端单手使用。

## 核心特性

- **4 天 3 晚无废话地理动线**：
  - **Day 1｜工业原点与名站商圈**：丰田产业技术纪念馆 → 诺里塔克森林 & 茑屋书店 → GLITCH COFFEE NAGOYA → 名站（JR Gate Tower / 高岛屋 / Bic Camera）→ 矢场猪排 / 味仙
  - **Day 2｜荣商圈、建筑地标与咖啡漫步**：TRUNK COFFEE 高岳本店 → 绿洲 21 & MIRAI TOWER → 名古屋市科学馆（白川公园）→ LACHIC / 松坂屋 / PARCO → 大须商店街 & KANNON COFFEE
  - **Day 3｜磁浮铁道工业与港区 / 热田线**：磁浮铁道馆（SCMAGLEV）→ 金城埠头水岸 → 热田神宫 & 蓬莱轩鳗鱼饭三吃 → 金山 / 名站补货
  - **Day 4｜近代遗产、晨间咖啡与收尾**：Coffee House Kako（名古屋 Morning 早餐）→ 四间道 / 名古屋城本丸御殿 → 名站伴手礼 → 中部国际机场 FLIGHT OF DREAMS（波音 787 初号机）
- **单手友好交互与日式杂志美学**：
  - 温暖和纸米白浅色模式 + 暗暖炭黑胶片深色模式（自动持久化）
  - 底部 6 键拇指热区导航（`D1` / `D2` / `D3` / `D4` / `清单` / `工具箱`）
  - 兴趣分类筛选（全部 / 工业遗产 / 精品咖啡 / 商圈地标 / 美食）
  - 休馆日预警徽章、精准换乘站名与步行分钟数、Google Maps 一键导航
- **实时进度条与本地 Checklist**：行程点位与行前准备清单均可单手勾选，进度自动保存到 `localStorage`。
- **顺路备选咖啡抽屉**：每日绑定 3 家顺路高分备选咖啡店，防排队或突发店休。
- **攻略提纯工具箱**：
  - 内置「视频字幕 / 长笔记 → 名古屋动线 JSON」专用 Gemini Prompt 模板（一键复制）
  - 支持直接粘贴 Gemini 输出的 JSON 数组追加新店、上传/导出 `.json` 备份文件，以及快速手动新增点位。

## 文件结构

```text
nagoya-guide/
├── index.html     # 主页面（移动端优先语义化结构）
├── styles.css     # 日式杂志风格样式与浅/深色主题系统
├── data.js        # 4 天 3 晚真实动线数据、备选咖啡库、行前清单与 Prompt 模板
├── app.js         # 零依赖交互逻辑（筛选、打卡、抽屉、JSON 导入导出）
├── vercel.json    # Vercel 静态部署与安全头配置
└── README.md      # 项目与部署说明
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
