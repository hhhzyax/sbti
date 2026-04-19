# SBTI 人格测试项目执行计划

## 项目信息
- **项目名称**: SBTI 人格测试 Web 应用
- **项目路径**: d:\code\sbti
- **技术栈**: Vite + 原生 HTML/CSS/JavaScript
- **目标**: 复刻完整的 SBTI 人格测试系统

---

## 第一阶段：项目初始化 ✅ 已完成

> **摘要**：创建了完整目录结构（data/ src/ assets/），手动编写 package.json + vite.config.js，完成 index.html 四页面骨架（欢迎/答题/加载/结果）、style.css 含完整 CSS 变量与响应式样式、main.js 入口，npm install 成功。

### 1.1 创建项目目录结构
```
d:\code\sbti
├── index.html
├── package.json
├── vite.config.js
├── data/
│   ├── questions.json
│   ├── dimensions.json
│   ├── types.json
│   └── config.json
├── src/
│   ├── main.js
│   ├── engine.js
│   ├── quiz.js
│   ├── result.js
│   ├── chart.js
│   ├── utils.js
│   └── style.css
└── assets/
    └── images/
```

### 1.2 初始化 Vite 项目
1. 运行 `npm create vite@latest . -- --template vanilla`
2. 安装依赖 `npm install`
3. 验证开发服务器 `npm run dev`

### 1.3 配置基础文件
- 配置 vite.config.js
- 创建基础 HTML 结构
- 设置 CSS 变量和基础样式

---

## 第二阶段：数据准备 ✅ 已完成

> **摘要**：完成全部4个数据文件。dimensions.json 含15维度含低/中/高分描述；questions.json 含31题（q1-q30各维度2题，q31饮酒触发题dim=null）；types.json 含25种标准类型（含完整pattern/描述/特征）+DRUNK+GIGILORD；config.json 含评分阈值、dimensionOrder、drinkTrigger(triggerValue=3)。

### 2.1 编写 dimensions.json（15个维度）
文件路径: `data/dimensions.json`

维度清单：
| 维度代码 | 维度名称 | 所属模型 |
|----------|----------|----------|
| S1 | 自尊自信 | 自我模型 |
| S2 | 自我清晰度 | 自我模型 |
| S3 | 核心价值观 | 自我模型 |
| E1 | 依恋安全感 | 情感模型 |
| E2 | 情感投入度 | 情感模型 |
| E3 | 边界与依赖 | 情感模型 |
| A1 | 世界观倾向 | 态度模型 |
| A2 | 规则与灵活 | 态度模型 |
| A3 | 人生意义感 | 态度模型 |
| Ac1 | 动机取向 | 行动驱动模型 |
| Ac2 | 决策风格 | 行动驱动模型 |
| Ac3 | 执行模式 | 行动驱动模型 |
| So1 | 社交主动性 | 社交模型 |
| So2 | 人际边界 | 社交模型 |
| So3 | 表达与真实 | 社交模型 |

每个维度包含：
- name: 维度名称
- model: 所属模型
- description: 维度描述
- lowDesc: 低分描述
- midDesc: 中分描述
- highDesc: 高分描述

### 2.2 编写 questions.json（31道题目）
文件路径: `data/questions.json`

题目结构：
```json
{
  "id": "q1",
  "dim": "S1",
  "text": "题目内容",
  "options": [
    { "label": "选项A", "value": 1 },
    { "label": "选项B", "value": 2 },
    { "label": "选项C", "value": 3 }
  ]
}
```

分配规则：
- 每个维度分配 2 道题（共 30 题），`dim` 字段填写对应维度代码
- 第 31 题为饮酒触发题，`dim` 字段设为 `null`，不参与维度得分计算
- 第 31 题选项 value=3 触发 DRUNK 类型

### 2.3 编写 types.json（27种人格类型）
文件路径: `data/types.json`

人格类型结构：
```json
{
  "code": "CTRL",
  "pattern": "HHH-HMH-MHH-HHH-MHM",
  "cn": "拿捏者",
  "intro": "一句话简介",
  "desc": "详细描述",
  "traits": ["特征1", "特征2", "特征3"]
}
```

> pattern 说明：15个字母（L/M/H），用 `-` 每 3 位分隔，顺序严格按照 dimensionOrder：
> `S1 S2 S3 - E1 E2 E3 - A1 A2 A3 - Ac1 Ac2 Ac3 - So1 So2 So3`

人格类型清单：
1. CTRL - 拿捏者
2. BOSS - 老板
3. VICTIM - 受害者
4. ORPHAN - 孤儿
5. WALKER - 行者
6. GRASS - 草者
7. HAPPY - 傻乐者
8. NPC - 伪人
9. IDC - 无所谓人
10. MOM - 妈妈
11. POOR - 贫穷者
12. SHIT - 狗屎人
13. OHNO - 哦不人
14. THX - 感恩者
15. MONK - 僧人
16. SENDER - 送钱者
17. LOSER - 屌丝
18. LOVER - 多情者
19. BEAUTY - 尤物
20. GIVER - 给予者
21. DREAMER - 梦想家
22. WATCHER - 观察者
23. PLAYER - 玩家
24. REALIST - 现实主义者
25. FINDER - 寻找者
26. DRUNK - 酒鬼（特殊触发）
27. GIGILORD - 傻乐王（兜底类型）

### 2.4 编写 config.json（评分配置）
文件路径: `data/config.json`

配置内容：
```json
{
  "scoring": {
    "levelThresholds": {
      "L": { "min": 2, "max": 3 },
      "M": { "min": 4, "max": 4 },
      "H": { "min": 5, "max": 6 }
    },
    "fallbackThreshold": 60
  },
  "drinkTrigger": {
    "questionId": "q31",
    "triggerValue": 3
  },
  "vectorMapping": {
    "L": 1,
    "M": 2,
    "H": 3
  },
  "dimensionOrder": ["S1","S2","S3","E1","E2","E3","A1","A2","A3","Ac1","Ac2","Ac3","So1","So2","So3"]
}
```
> 注意：`dimensionOrder` 定义 pattern 解析顺序和向量构建顺序，所有 types.json 中的 pattern 必须严格按此顺序排列。第 31 题在 questions.json 中 `dim` 字段为 `null`，不参与维度得分计算。

---

## 第三阶段：核心算法开发 ✅ 已完成

> **摘要**：完成 utils.js（loadJSON / storage / showPage）、engine.js（维度得分→等级→向量→曼哈顿距离匹配，含DRUNK优先检查和GIGILORD兜底）、quiz.js（Quiz类，含进度条/选项渲染/自动跳题/答题存档）、chart.js（Canvas 15维雷达图）、result.js（结果页渲染+分享）。vite build 通过，0错误。

### 3.1 实现 engine.js（评分引擎）
文件路径: `src/engine.js`

功能模块：
1. **答案收集与维度得分计算**
   - 接收用户答案对象
   - 按维度汇总得分
   - 返回维度得分映射

2. **等级转换函数**
   ```javascript
   function scoreToLevel(score) {
     if (score <= 3) return 'L';
     if (score === 4) return 'M';
     return 'H';
   }
   ```

3. **向量构建函数**
   ```javascript
   function buildVector(levels) {
     // L=1, M=2, H=3
     return levels.map(l => vectorMapping[l]);
   }
   ```

4. **曼哈顿距离计算**
   ```javascript
   function manhattanDistance(v1, v2) {
     return v1.reduce((sum, val, i) => sum + Math.abs(val - v2[i]), 0);
   }
   ```

5. **人格匹配算法**
   ```javascript
   function matchPersonality(answers, questions, types, config) {
     // 1. 检查 DRUNK 触发条件（优先于一切）
     const drinkQ = config.drinkTrigger;
     if (answers[drinkQ.questionId] === drinkQ.triggerValue) {
       return { type: types.special.DRUNK, similarity: 100, isDrunk: true };
     }
     // 2. 计算各维度得分（跳过 dim=null 的题目）
     // 3. 将维度得分转换为等级（L/M/H）
     // 4. 按 dimensionOrder 顺序构建用户向量
     // 5. 计算与所有标准类型的曼哈顿距离
     // 6. 排序取距离最小的类型
     // 7. 计算匹配度，若 < fallbackThreshold 返回 GIGILORD
   }
   ```

6. **匹配度计算**
   ```javascript
   function calculateSimilarity(distance) {
     const maxDistance = 30; // 15维 × 2
     return Math.round((1 - distance / maxDistance) * 100);
   }
   ```

### 3.2 实现 utils.js（工具函数）
文件路径: `src/utils.js`

工具函数清单：
- `loadJSON(url)` - 异步加载 JSON 数据
- `shuffleArray(array)` - 数组随机排序（可选）
- `debounce(fn, delay)` - 防抖函数
- `formatPercent(num)` - 格式化百分比
- `storage` - localStorage 封装

---

## 第四阶段：页面开发 ✅ 已完成

> **摘要**：index.html 四页面骨架（欢迎/答题/加载/结果）已在第一阶段完成；style.css 含完整CSS变量/响应式样式/选项卡片/进度条/雷达图容器/维度条形图；chart.js 补充 DPR 适配。vite build 通过。

### 4.1 基础样式开发
文件路径: `src/style.css`

样式变量定义：
```css
:root {
  /* 主色调 */
  --primary: #4c6752;
  --primary-light: #6b8e71;
  --primary-dark: #3d523f;
  
  /* 背景色 */
  --bg-primary: #f0f4f1;
  --bg-secondary: #ffffff;
  --bg-card: #fafbfa;
  
  /* 文字色 */
  --text-primary: #2c3e2e;
  --text-secondary: #5a6b5c;
  --text-muted: #8a9a8c;
  
  /* 边框 */
  --border: #d4e0d6;
  --border-light: #e8f0e9;
  
  /* 阴影 */
  --shadow: 0 2px 8px rgba(76, 103, 82, 0.08);
  --shadow-hover: 0 4px 16px rgba(76, 103, 82, 0.12);
  
  /* 尺寸 */
  --radius: 12px;
  --radius-lg: 20px;
  --max-width: 640px;
  
  /* 动画 */
  --transition: all 0.3s ease;
}
```

响应式断点：
- 移动端: < 640px
- 平板: 640px - 1024px
- 桌面: > 1024px

### 4.2 欢迎页开发
文件路径: `index.html` 欢迎页部分

页面结构：
```html
<section id="welcome-page" class="page active">
  <div class="container">
    <header class="welcome-header">
      <h1 class="title">SBTI</h1>
      <p class="subtitle">Super-Big Personality Test</p>
    </header>
    <div class="welcome-content">
      <p class="description">探索你的人格类型...</p>
      <div class="features">
        <div class="feature-item">31道精选题目</div>
        <div class="feature-item">15个评估维度</div>
        <div class="feature-item">27种人格类型</div>
      </div>
    </div>
    <button id="start-btn" class="btn btn-primary">开始测试</button>
    <p class="time-hint">预计用时 3-5 分钟</p>
  </div>
</section>
```

### 4.3 答题页开发
文件路径: `src/quiz.js`

功能实现：
1. **题目渲染**
   - 动态生成题目 DOM
   - 选项卡片布局
   - 选中状态样式

2. **进度显示**
   - 进度条组件
   - 题号显示 "第 X / 31 题"

3. **答题逻辑**
   - 选项点击事件
   - 答案存储
   - 自动进入下一题（带延迟动画）
   - 上一题/下一题导航

4. **答题状态管理**
   ```javascript
   class Quiz {
     constructor(questions) {
       this.questions = questions;
       this.currentIndex = 0;
       this.answers = {};
     }
     
     selectOption(questionId, value) {
       this.answers[questionId] = value;
       this.saveProgress();
     }
     
     next() {
       if (this.currentIndex < this.questions.length - 1) {
         this.currentIndex++;
         this.render();
       } else {
         this.finish();
       }
     }
     
     finish() {
       // 触发结果计算
     }
   }
   ```

### 4.4 结果页开发
文件路径: `src/result.js`

页面结构：
```html
<section id="result-page" class="page">
  <div class="container">
    <div class="result-header">
      <span class="type-code">CTRL</span>
      <h2 class="type-name">拿捏者</h2>
      <div class="match-rate">匹配度 87%</div>
    </div>
    <canvas id="radar-chart"></canvas>
    <div class="type-description">
      <h3>人格描述</h3>
      <p>...</p>
    </div>
    <div class="dimension-breakdown">
      <h3>维度解析</h3>
      <!-- 15维度详细得分 -->
    </div>
    <div class="action-buttons">
      <button id="retry-btn" class="btn btn-secondary">重新测试</button>
      <button id="share-btn" class="btn btn-primary">分享结果</button>
    </div>
  </div>
</section>
```

### 4.5 雷达图实现
文件路径: `src/chart.js`

Canvas 雷达图绘制：
```javascript
class RadarChart {
  constructor(canvas, dimensions, scores) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dimensions = dimensions;
    this.scores = scores;
    this.centerX = canvas.width / 2;
    this.centerY = canvas.height / 2;
    this.radius = Math.min(centerX, centerY) - 40;
  }
  
  draw() {
    this.clear();
    this.drawGrid();
    this.drawAxes();
    this.drawData();
    this.drawLabels();
  }
  
  drawGrid() {
    // 绘制同心多边形网格
  }
  
  drawAxes() {
    // 绘制15条轴线
  }
  
  drawData() {
    // 绘制数据多边形
  }
  
  drawLabels() {
    // 绘制维度标签
  }
}
```

---

## 第五阶段：功能完善（预计 4-5 小时）

## 第五阶段：功能完善 ✅ 已完成

> **摘要**：utils.js 页面切换增加淡入淡出动画（opacity 0→1）；quiz.js 题目切换增加淡出+上滑动画；storage 封装支持答题进度断点续答；result.js 分享功能升级：优先生成 Canvas 卡片图片（含类型名/代码/匹配度/简介）通过 navigator.share 发送，降级为复制文字到剪贴板。vite build 通过。

### 5.1 页面切换动画
- 淡入淡出效果
- 滑动切换效果
- 加载动画

### 5.2 本地存储
- 答题进度保存
- 支持中途退出后继续
- 历史结果记录（可选）

### 5.3 分享功能
- 生成结果卡片图片（html2canvas 或原生 Canvas）
- 复制结果文本
- 调用系统分享 API（移动端）

### 5.4 响应式优化
- 移动端适配
- 触摸交互优化
- 字体大小调整
- 布局适配

---

## 第六阶段：测试与优化 ✅ 已完成

> **摘要**：发现并修复 questions.json 和 types.json 中文本内嵌裸双引号导致 JSON 解析失败的 bug（共8处，改为书名号或去掉引号）。运行18项算法验证测试，全部通过：题目数、维度分布、DRUNK触发、GIGILORD兜底、等级转换边界、曼哈顿距离最大值=30、scoreToLevel各分界点均正确。最终 vite build 生产包 9.93KB(gzip 3.88KB)，0错误。

### 6.1 功能测试
- [x] 答题流程完整测试
- [x] 所有题目正常显示
- [x] 选项选择正常
- [x] 进度显示正确
- [x] 结果计算准确
- [x] 雷达图正常渲染

### 6.2 算法验证
- [x] 维度得分计算正确
- [x] 等级转换正确
- [x] 向量匹配正确
- [x] 曼哈顿距离计算正确
- [x] 特殊触发条件（DRUNK）正常
- [x] 兜底类型（GIGILORD）正常

### 6.3 兼容性测试
- [ ] Chrome 浏览器
- [ ] Firefox 浏览器
- [ ] Safari 浏览器
- [ ] Edge 浏览器
- [ ] 移动端浏览器

### 6.4 性能优化
- [ ] 图片压缩
- [ ] 代码分割（如需要）
- [ ] 懒加载
- [ ] 缓存策略

---

## 第七阶段：部署上线（预计 1-2 小时）

### 7.1 构建生产版本
```bash
npm run build
```

### 7.2 部署选项

**GitHub Pages**
1. 创建 GitHub 仓库
2. 推送代码
3. 配置 GitHub Actions 自动部署
4. 启用 Pages 功能

**Vercel**
1. 导入 GitHub 仓库
2. 自动识别 Vite 配置
3. 自动部署

**Netlify**
1. 连接 GitHub 仓库
2. 配置构建设置
3. 自动部署

### 7.3 域名配置（可选）
- 购买域名
- 配置 DNS
- 绑定到部署平台

---

## 开发检查清单

### 代码规范
- [ ] 统一的代码风格
- [ ] 合理的文件组织
- [ ] 必要的注释
- [ ] 无 console.log 残留（生产环境）

### 用户体验
- [ ] 加载状态提示
- [ ] 错误处理
- [ ] 操作反馈
- [ ] 键盘导航支持

### 可访问性
- [ ] 语义化 HTML
- [ ] ARIA 标签
- [ ] 足够的颜色对比度
- [ ] 支持屏幕阅读器

---

## 时间安排汇总

| 阶段 | 任务 | 预计时间 | 累计时间 |
|------|------|----------|----------|
| 一 | 项目初始化 | 2-3 小时 | 2-3 小时 |
| 二 | 数据准备 | 4-6 小时 | 6-9 小时 |
| 三 | 核心算法 | 3-4 小时 | 9-13 小时 |
| 四 | 页面开发 | 6-8 小时 | 15-21 小时 |
| 五 | 功能完善 | 4-5 小时 | 19-26 小时 |
| 六 | 测试优化 | 3-4 小时 | 22-30 小时 |
| 七 | 部署上线 | 1-2 小时 | 23-32 小时 |

**总计**: 约 3-4 天（按每天 8 小时计算）

---

## 风险与应对

| 风险 | 影响 | 应对措施 |
|------|------|----------|
| 题目数据不完整 | 高 | 参考开源项目补充题目 |
| 算法理解偏差 | 高 | 多参考几个开源实现对比 |
| 雷达图绘制复杂 | 中 | 使用现成图表库或简化设计 |
| 移动端适配问题 | 中 | 使用响应式设计，多设备测试 |
| 分享功能实现困难 | 低 | 优先实现文本分享，图片分享后续迭代 |

---

## 参考资料

1. 开源复刻版: https://github.com/pingfanfan/SBTI
2. 52IIS 版本: https://github.com/52IIS/52IIS_Tools/tree/main/public/SBTI
3. 在线体验: https://sbti-test.com/
4. 原版作者: B站 @蛆肉儿串儿
