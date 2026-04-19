# SBTI 人格测试项目需求文档

## 1. 项目概述

### 1.1 项目背景
SBTI（Super-Big Personality Test / 傻乎乎的大人格测试）是源自 B 站 UP 主 @蛆肉儿串儿 的人气性格测试项目。它采用 5 大模型 × 15 个心理维度的评估体系，比传统 MBTI 更加细致和有趣，用戏谑、梗文化浓厚的方式解读自我。

### 1.2 项目目标
复刻一个完整的 SBTI 人格测试 Web 应用，包含：
- 完整的 31 道测试题目
- 15 维度评分体系
- 27 种人格类型匹配
- 精美的结果展示页面
- 支持分享功能

### 1.3 技术选型
- **构建工具**: Vite
- **前端**: 原生 HTML/CSS/JavaScript（无框架依赖）
- **图表**: Canvas API 绘制雷达图
- **部署**: 静态托管（GitHub Pages / Vercel / Netlify）

---

## 2. 功能需求

### 2.1 核心功能模块

| 模块 | 功能描述 |
|------|----------|
| 欢迎页 | 介绍测试，开始按钮 |
| 答题页 | 逐题展示，选项选择，进度显示 |
| 计算页 | 加载动画，评分计算 |
| 结果页 | 人格类型展示，雷达图，维度解读，分享功能 |

### 2.2 答题流程
1. 用户点击"开始测试"
2. 逐题展示（共 31 题）
3. 每题 3-4 个选项，单选
4. 显示答题进度
5. 最后一题后自动计算结果
6. 展示结果页面

### 2.3 结果展示
- 人格类型代码（如 CTRL、MONK 等）
- 人格中文名称（如"拿捏者"、"僧人"等）
- 匹配度百分比
- 15 维度雷达图
- 人格详细描述
- 各维度得分解读
- 分享卡片生成

---

## 3. 数据模型

### 3.1 五大模型与十五维度

| 模型 | 维度代码 | 维度名称 |
|------|----------|----------|
| **自我模型 (Self)** | S1 | 自尊自信 |
| | S2 | 自我清晰度 |
| | S3 | 核心价值观 |
| **情感模型 (Emotional)** | E1 | 依恋安全感 |
| | E2 | 情感投入度 |
| | E3 | 边界与依赖 |
| **态度模型 (Attitude)** | A1 | 世界观倾向 |
| | A2 | 规则与灵活 |
| | A3 | 人生意义感 |
| **行动驱动模型 (Action)** | Ac1 | 动机取向 |
| | Ac2 | 决策风格 |
| | Ac3 | 执行模式 |
| **社交模型 (Social)** | So1 | 社交主动性 |
| | So2 | 人际边界 |
| | So3 | 表达与真实 |

### 3.2 评分规则
- 每个维度包含 **2 道题**
- 每题选项分值：1（低）、2（中）、3（高）
- 维度总分 = 两题分值之和（范围 2-6）
- 分级标准：
  - ≤3 分 → **L**（Low，低）
  - 4 分 → **M**（Medium，中）
  - ≥5 分 → **H**（High，高）

### 3.3 人格类型库（27种）

**标准类型（25种）**：
CTRL（拿捏者）、BOSS（老板）、VICTIM（受害者）、ORPHAN（孤儿）、WALKER（行者）、
GRASS（草者）、HAPPY（傻乐者）、NPC（伪人）、IDC（无所谓人）、MOM（妈妈）、
POOR（贫穷者）、SHIT（狗屎人）、OHNO（哦不人）、THX（感恩者）、MONK（僧人）、
SENDER（送钱者）、LOSER（屌丝）、LOVER（多情者）、BEAUTY（尤物）、GIVER（给予者）、
DREAMER（梦想家）、WATCHER（观察者）、PLAYER（玩家）、REALIST（现实主义者）、FINDER（寻找者）

**隐藏/兜底类型（2种）**：
- **DRUNK（酒鬼）**: 特殊触发条件（饮酒相关问题）
- **GIGILORD（HHHH）**: 当匹配度低于阈值时的兜底类型

---

## 4. 算法需求

### 4.1 核心匹配算法（曼哈顿距离）

```javascript
// 1. 构建用户 15 维向量（L=1, M=2, H=3）
userVector = [3, 2, 1, 3, 2, 2, 1, 3, 2, 1, 2, 3, 1, 2, 3] // 示例

// 2. 计算与每种人格类型的曼哈顿距离
distance = Σ|userVector[i] - typeVector[i]|  // i 从 0 到 14

// 3. 距离越小，匹配度越高
// 4. 按距离升序排列，取距离最小的类型
```

### 4.2 匹配度计算
```javascript
// 最大可能距离 = 15维 × 每维最大差值2 = 30
maxDistance = 30
similarity = (1 - distance / maxDistance) × 100%
```

### 4.3 特殊规则优先级
1. **DRUNK 触发**: 如果用户在第 31 题（饮酒相关问题）选择 value=3 的选项，强制返回 DRUNK 类型（该题不参与任何维度得分计算）
2. **GIGILORD 兜底**: 如果最高匹配度 **< 60%**（不含60%），返回 GIGILORD 类型
3. **正常匹配**: 返回距离最小的标准类型

---

## 5. 页面设计需求

### 5.1 欢迎页
- 标题：SBTI 人格测试
- 副标题：Super-Big Personality Test
- 简介文字
- 开始测试按钮
- 预计用时提示（约 3-5 分钟）

### 5.2 答题页
- 进度条（显示当前题号/总题数）
- 题目文本
- 选项列表（卡片式布局）
- 选中状态样式
- 自动进入下一题或下一题按钮

### 5.3 结果页
- 人格类型大标题（代码 + 中文名）
- 匹配度百分比
- 15 维度雷达图（Canvas 绘制）
- 人格描述卡片
- 各维度详细解读
- 重新测试按钮
- 分享按钮（生成分享卡片）

### 5.4 响应式设计
- 移动端优先
- 适配各种屏幕尺寸
- 触摸友好的交互

---

## 6. 数据文件结构

### 6.1 questions.json（题目数据）
```json
[
  {
    "id": "q1",
    "dim": "S1",
    "text": "题目内容...",
    "options": [
      { "label": "选项A", "value": 1 },
      { "label": "选项B", "value": 2 },
      { "label": "选项C", "value": 3 }
    ]
  },
  {
    "id": "q31",
    "dim": null,
    "text": "饮酒相关问题...",
    "options": [
      { "label": "选项A", "value": 1 },
      { "label": "选项B", "value": 2 },
      { "label": "选项C（触发DRUNK）", "value": 3 }
    ]
  }
]
```
> 注意：`dim: null` 表示第 31 题为特殊题，不参与任何维度得分计算，仅用于 DRUNK 触发判断。

### 6.2 dimensions.json（维度定义）
```json
{
  "S1": {
    "name": "自尊自信",
    "model": "自我模型",
    "desc": "...",
    "lowDesc": "低自尊，容易自我怀疑",
    "midDesc": "自我评价较为平衡",
    "highDesc": "自信充足，相信自身价值"
  }
  // ... 共 15 个维度，每个维度含 lowDesc / midDesc / highDesc
}
```

### 6.3 types.json（人格类型）
```json
{
  "standard": [
    {
      "code": "CTRL",
      "pattern": "HHH-HMH-MHH-HHH-MHM",
      "cn": "拿捏者",
      "intro": "一句话简介",
      "desc": "详细描述...",
      "traits": ["特征1", "特征2", "特征3"]
    }
  ],
  "special": {
    "DRUNK": {
      "code": "DRUNK",
      "cn": "酒鬼",
      "intro": "一句话简介",
      "desc": "详细描述...",
      "traits": []
    },
    "GIGILORD": {
      "code": "GIGILORD",
      "cn": "HHHH",
      "intro": "一句话简介",
      "desc": "详细描述...",
      "traits": []
    }
  }
}
```
> 注意：pattern 格式为 15 个字母（L/M/H），用 `-` 每 3 位分隔，顺序对应维度：S1 S2 S3 - E1 E2 E3 - A1 A2 A3 - Ac1 Ac2 Ac3 - So1 So2 So3。

### 6.4 config.json（配置）
```json
{
  "scoring": {
    "levelThresholds": { "L": [2, 3], "M": [4, 4], "H": [5, 6] },
    "fallbackThreshold": 60
  },
  "drinkTrigger": {
    "questionId": "q31",
    "triggerValue": 3
  },
  "vectorMapping": { "L": 1, "M": 2, "H": 3 },
  "dimensionOrder": ["S1","S2","S3","E1","E2","E3","A1","A2","A3","Ac1","Ac2","Ac3","So1","So2","So3"]
}
```
> 注意：`triggerValue: 3` 表示选了第 31 题 value=3 的选项时触发 DRUNK。`dimensionOrder` 定义向量构建和 pattern 解析的维度顺序。

---

## 7. 项目文件结构

```
sbti/
├── index.html              # 入口页面
├── data/                   # 数据文件
│   ├── questions.json      # 31道题目
│   ├── dimensions.json     # 15维度定义
│   ├── types.json          # 27种人格类型
│   └── config.json         # 评分配置
├── src/
│   ├── main.js             # 入口脚本
│   ├── engine.js           # 评分算法核心
│   ├── quiz.js             # 答题流程控制
│   ├── result.js           # 结果页渲染
│   ├── chart.js            # 雷达图绘制
│   ├── utils.js            # 工具函数
│   └── style.css           # 样式文件
├── assets/                 # 静态资源
│   └── images/             # 人格类型图片（可选）
├── docs/
│   └── analysis.md         # 算法分析文档
├── package.json
├── vite.config.js
└── README.md
```

---

## 8. 开发里程碑

| 阶段 | 任务 | 预计时间 |
|------|------|----------|
| 1 | 搭建项目结构，配置 Vite | 0.5 天 |
| 2 | 编写数据文件（题目、维度、类型） | 1 天 |
| 3 | 实现评分算法引擎 | 0.5 天 |
| 4 | 开发答题页面 | 1 天 |
| 5 | 开发结果页面 + 雷达图 | 1 天 |
| 6 | 样式美化 + 响应式适配 | 1 天 |
| 7 | 分享功能 + 测试优化 | 0.5 天 |
| 8 | 部署上线 | 0.5 天 |

---

## 9. 参考资源

- **原版测试**: B站 @蛆肉儿串儿（UID: 417038183）
- **开源复刻版**: https://github.com/pingfanfan/SBTI
- **52IIS 版本**: https://github.com/52IIS/52IIS_Tools/tree/main/public/SBTI
- **在线体验**: https://sbti-test.com/
