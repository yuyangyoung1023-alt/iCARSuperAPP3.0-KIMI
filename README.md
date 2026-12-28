# iCAR超级APP-KIMI 3.0

**在线演示（国内推荐，Kimi 托管）：<https://5r5gcol4iybog.ok.kimi.link/>**（公开发布，任何人可直接访问）

备用地址（GitHub Pages，海外访问）：<https://yuyangyoung1023-alt.github.io/iCARSuperAPP3.0-KIMI/>

iCAR 智能管家是面向 iCAR V25 的智能座舱交互 Demo。本地运行可查看当前代码对应的界面。上方托管地址的版本取决于最近一次发布。

纯静态站点（HTML + CSS + JS），无需构建，本地起服务即可完整体验。

## 快速开始

三种启动方式任选其一（均支持 HTTP Range，视频可正常播放）：

```bash
# 方式一：双击启动（macOS）
启动V3.command          # 打开 http://127.0.0.1:8767/

# 方式二：命令行
python3 run.py

# 方式三：开发预览（支持 --host/--port 转发）
python3 scripts/dev-server.py --port 7100
# 或 npm run dev
```

> 注意：必须用上述方式启动，不要用 `python3 -m http.server`——它不支持 Range 分段请求，Chrome 会无法播放 MP4 视频。

## 主要功能

- **发现页**展示 42 张卡片，涵盖智慧场景（16）、iCAR趣玩（8）、智能车控（5）、智慧出行（5）、智慧生活（5）、智慧娱乐（3）。当前分类的卡片纵向排布，分类栏在滚动时置顶。封面按需加载，[12 张含车辆外观的封面](qa/revision-visual/v25-locations.md)沿用各自的原始构图，参照首页白色 V25 的多角度图片重绘。点击分类、V25 或卡基狗，车灯会亮起，卡基狗歪头回应。
- **对话演示**覆盖 36 张卡片。打开详情即可查看「可以怎么说？」，点击播放后听车主与智能管家的对话。配音使用本机 Qwen3-TTS 的 Dylan 和 Serena 预设音色合成，字幕跟随音频进度。音频只在进入对应详情后加载，演示不调用麦克风或执行真实操作。
- **智能车书**播放实车视频 `assets/videos/manual.mp4`，时长约 64 秒，保留原声。右侧展示「中控屏有哪些功能」、回答摘要和自定义中控屏界面的追问。
- **完整介绍视频**：主视觉「查看完整介绍」弹出 16:9 视频弹窗，视频位 `assets/videos/intro.mp4`。
- **独立应用**包括「寻车与停车缴费」和「哨兵PLUS」。点击「立即体验」可查看模拟跳转。
- **寻车与停车缴费**左侧保留功能介绍，含寻车和停车缴费两个章节。右侧的实车演示 `assets/videos/find-car-parking-live.mp4` 全长约 5 分 30 秒，可跳到手机寻车（02:45）和出口扫码（05:00）。每组章节只控制对应视频，切换时另一段暂停并保留进度。
- **哨兵PLUS**详情页左侧播放原有功能介绍，右侧播放实车演示 `assets/videos/sentry-plus-live.mp4`。窄屏时按相同顺序上下排列。两段视频可分别拖动和重播，播放其中一段会暂停另一段并保留进度。原有说明收在播放器下方的「场景说明」中。
- **智能应用大师**通过天气卡片、露营卡片和语音交互界面（VUI）示例，演示如何用自然语言定制内容和样式。播放器使用 `assets/videos/app-master.mp4`，点击「查看卡片效果」可跳到 02:31。「立即体验」沿用语音助手，当前 Demo 不会创建真实桌面卡片。
- **我的场景**：左侧「系统推荐 / 我的创建」来源卡片 + 右侧名称搜索；按 开启优先 → 使用频率 排序，开关切换完全静默并以 FLIP 动效挪位。
- **助手设置**：全屏五分类导航——我的记忆 / 我的智能代理（角色引擎）/ 语音与唤醒 / 账号 / 隐私与权限。
- **多意图与分布式智能体**中，复杂车控示例包含 8 项指令，出行、生活、音乐和视频各有 10 项。「分布式智能体」播放约 78 秒的实拍视频 `assets/videos/distributed-agents.mp4`，右侧用两轮对话演示如何保留目的地、调整途经点。「立即体验」进入现有全局语音流程，未接入真实的分布式执行服务。

## 整改记录

本版本相对 3.0 基线共完成八轮整改，详见 [CHANGELOG.md](CHANGELOG.md)：

1. 车模抠图修复（底部锚定，五种分辨率不裁切不悬空）+ 33 张高保真场景封面补齐
2. 我的场景重构（来源卡片 + 搜索 + 排序）/ 设置全屏导航 / 分类切换动效 / 素色背景
3. 开关静默 + 动效重做（39 路并行动画）
4. 动效节奏放慢到完整展示标准，狗狗替换为「跳起扑食」
5. 主视觉改「查看完整介绍」视频弹窗
6. 三独立 APP 场景改虚拟跳转
7. 接入完整介绍视频（成片）
8. 修复视频无法播放（自研 Range 静态服务器）

## 上一版界面（7711a0e）

| 发现页 | 点击反馈 |
| --- | --- |
| ![发现页](qa/kimi-audit/agent-discover.webp) | ![车灯与卡基狗](qa/kimi-audit/agent-tap.webp) |

| 寻车与停车缴费 | 分布式智能体 |
| --- | --- |
| ![视频章节](qa/kimi-audit/agent-parking.webp) | ![任务分工](qa/kimi-audit/agent-detail.webp) |

## 历史版本界面

| 发现页 | 我的场景 |
| --- | --- |
| ![发现页](qa/kimi-audit/final-smart.png) | ![我的场景](qa/kimi-audit/final-mine.png) |

| 哨兵PLUS 详情（视频播放） | 完整介绍视频弹窗 |
| --- | --- |
| ![哨兵PLUS](qa/kimi-audit/r8-sentry-video.png) | ![完整介绍](qa/kimi-audit/r7-video-playing.png) |

## 目录结构

```
├── index.html            # 入口
├── assets/               # 样式 / 脚本 / 品牌素材 / 封面 / 音视频
│   ├── v3.js, v3.css, discover.css  # 3.0 主逻辑与样式
│   ├── covers/           # 场景卡片封面
│   ├── brand/            # 车模抠图 / 卡基狗 / 背景
│   └── videos/           # 完整介绍、场景视频与合并片源
├── scripts/              # Range 静态服务器与预览启动器
├── qa/                   # 回归脚本与验收截图
├── run.py / 启动V3.command
└── sw.js                 # PWA 离线缓存
```

## 发现页回归

启动 7100 端口的本地预览，确保 Node.js 可加载 Playwright 且已安装 Chrome，然后运行 `node qa/agent-discover.cjs`。脚本检查五种尺寸、卡片顺序、按键反馈、章节跳转、分工演示与语音入口。麦克风请求使用测试替身。再运行 `node qa/dialogues.cjs`，逐项检查 36 段语音的播放、拖动、重播、字幕与关闭行为，以及车书的实车视频和示例问答。

## 技术说明

- 无构建依赖，纯原生 HTML/CSS/JS，PWA 离线缓存（`sw.js`）。
- 自带支持 HTTP Range（206 Partial Content）的静态服务器 `scripts/range_server.py`，保证 Chrome 下 MP4 正常播放。
- 回归测试基于 Playwright：`node qa/kimi-video-fix-check.cjs`（视频链路）、`node qa/kimi-r3-check.cjs`（动效与交互）。
