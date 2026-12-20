# 勾指起誓 · 朱墨流年 v4（四时长卷）

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

基于 SVG 矢量绘图与 WebGL2 水彩星河着色器制作的音乐可视化长卷网页播放器，支持离线单文件播放、本地换歌、音画校时、字体自定义以及浏览器端一键导出视频。

- **辅助生成 / 修改工具**：GPT-6.3 Astra
- **参考视频**：[[勾指起誓]两笔一生 by 6.3Astra](https://www.bilibili.com/video/BV1qnm2zwEM1/)
- **成品视频**：*[暂无]*

---

## 主要功能

- **双时间轴模式**：支持 **完整版（184 秒，精确 `183.53683s`，25 场次）** 与 **精简版（140 秒，`4199/30s`，19 场次）**。
- **矢量 + 着色器混合渲染**：
  - 使用本地 SVG 笔画生成四季近景、远山分层、树木、村屋、拱桥、水纹、双燕与江上长卷。
  - 结合 WebGL2 片元着色器渲染水彩星河、纸纹与云雾。
- **本地换歌与音画校时**：支持点击「换歌」导入或直接拖入本地音视频文件（换歌后默认切换至精简版 140 秒）；提供以 `0.1s` 为步进的音画同步偏移调整（提前 / 延后 / 归零）。
- **字体与字幕自定义**：可分别替换「画面大字」「画面小字」「底部字幕」字体（输入本机字体名或载入 `TTF` / `OTF` / `WOFF` / `WOFF2` 文件，仅在本次打开期间于本地生效，不上传任何服务器）；支持独立开关画面歌词与底部字幕。
- **一键导出视频**：基于浏览器 **WebCodecs** API 导出 `1280×720`、`30 fps` 视频（优先 `MP4 (H.264 + AAC)`，不支持时自动回退至 `WebM (VP8 + Opus)`），支持导出完整视频或从当前进度导出至片尾。

---

## 快速开始

### 直接打开观看

- **单文件离线版**：若已通过构建脚本生成 `勾指起誓·朱墨流年v4.html`，直接使用新版 **Edge / Chrome** 双击打开即可离线播放。
- **分文件源码版**：直接用浏览器打开本目录的 `index.html`。若仓库未包含原音频，可点击右上角 **「换歌」** 导入（或拖入）本地音频文件。

### 重新构建独立版 HTML

将合法获取的本地音频命名为 `勾指起誓.mp3` 放置在本目录后，使用 **Python 3** 运行：

```bash
python build.py
```

脚本会执行以下操作：
1. 将脚本内联并把 `勾指起誓.mp3` 以 Base64 形式嵌入，在**上一级目录**生成独立版 `勾指起誓·朱墨流年v4.html`。
2. 在 `制作/` 目录下生成 `sound.js`，供分文件网页在本地读取音频。

> 导出视频功能依赖 `VideoEncoder` / `AudioEncoder` / `VideoFrame` / `AudioData`（WebCodecs API），请使用新版 Edge 或 Chrome。

---

## 快捷键

| 按键 | 功能 |
| :--- | :--- |
| `Space` / `K` | 播放 / 暂停 |
| `F` | 切换全屏 |
| `H` | 切换沉浸模式（隐藏界面） |
| `Esc` | 退出沉浸模式 / 关闭展开面板 |
| `L` | 切换歌词显示 |
| `M` | 静音 / 取消静音 |
| `←` / `→` | 后退 / 前进 `5` 秒 |
| `,` / `.` | 暂停并逐帧后退 / 前进（`1/30` 秒） |
| `Home` / `End` | 跳至开头 / 片尾 |
| `1` / `2` / `3` / `4` | 跳转至关键段落（`69s` / `112s` / `134s` / 尾声 `175s`，精简版 `132.5s`） |

> 鼠标悬停在进度条上可查看当前时间与对应场次名称。

---

## 目录结构

```text
.
├── index.html          # 播放器界面与样式入口
├── build.py            # Python 3 打包脚本（生成上一级独立版 HTML 及 制作/sound.js）
├── score.js            # 场次划分、完整/精简时间轴与歌词时间点
├── rooms.js            # 双燕与后段江上长卷 SVG 几何绘制
├── seasons.js          # 四季近景、山脊、远岸与倒影矢量图版
├── engine.js           # 运笔、歌词、镜头投影与 canalLens 视角控制
├── galaxy.js           # WebGL2 水彩星河、纸纹与云雾着色器
├── player.js           # 播放控制、换歌、校时、字体替换与快捷键逻辑
├── export.js           # WebCodecs 帧合成与音视频导出逻辑
├── muxers.js           # 第三方 MP4 / WebM 封装库（MIT License，见下方说明）
├── README.md           # 项目说明文档
├── 勾指起誓.mp3        # [本地素材，不随开源仓库分发] 原音频文件
├── 勾指起誓.lrc        # [本地素材，不随开源仓库分发] 歌词文件
└── 制作/
    └── sound.js        # [构建产物，不随开源仓库分发] Base64 音频封装
```

---

## 模块说明

- `seasons.js`：绘制四季近景、山脊、远岸和倒影。片头桃枝随推镜移出上沿；雪景里的树木、村屋和积雪位于同一片雪坡上。
- `engine.js`：负责运笔、歌词和镜头投影。雨巷的拱桥与岸边屋舍共用 `canalLens`；雪山镜头单独平滑，保留原有运笔节奏。
- `rooms.js`：绘制双燕与后段江上长卷。山峰沿用《朱墨长廊》的轮廓和笔触；远、中、近三层山按各自的距离移动，近处桃枝随镜头向右摇移而从左侧出画。
- `score.js`：记录场次与歌词时间轴。音轨、双燕及歌词沿用完整时间轴，同时兼容精简版 140 秒时间轴。
- `galaxy.js`：海陆轮廓沿用原画的 `cosmShore`，星带、纸纹和云雾由 WebGL2 着色器实时生成。若 WebGL2 不可用，会自动切回原来的 SVG 星图。

第一段星河推近前，塔楼随岸线一起淡出。约 115 秒，`engine.js` 中的 `horizon` 使用下一镜的 `second.baseline`，让地球上沿连续过渡到墨线。

---

## 来源与致谢

- **基础与原动画**：本作在《勾指起誓·朱墨长廊》基础上迭代修改，原动画来自 **6.3Astra Ultra** 的 [YukinoShelly/Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra)（GitHub: [@YukinoShelly](https://github.com/YukinoShelly) / B 站: `@蔡徐影_`）。
- **参考视频**：[[勾指起誓]两笔一生 by 6.3Astra](https://www.bilibili.com/video/BV1qnm2zwEM1/)。
- **山水生成思路参考**：
  - [LingDong-/shan-shui-inf](https://github.com/LingDong-/shan-shui-inf)
  - [MushroomFleet/SVG_ShanShui-cli](https://github.com/MushroomFleet/SVG_ShanShui-cli)（`MIT License`）
  > 本作使用本地 SVG 笔画生成山形、树木和水纹，播放与重建均无需安装上述两个项目。
- **音视频封装库**：`muxers.js` 内含以下两个开源库，均遵循 **MIT License**（文件头部已完整保留原版权与许可声明）：
  - `mp4-muxer` — `Copyright (c) 2023 Vanilagy`（MIT License）
  - `webm-muxer` — `Copyright (c) 2022 Vanilagy`（MIT License）
- **原曲信息**：《勾指起誓》词曲 ilem，原唱洛天依。

---

## 许可协议与版权声明

### 1. 本项目原创内容：`CC BY 4.0`

除下方明确列出的第三方内容外，本项目作者原创的修改、绘制、编排与文档内容采用 **[知识共享 署名 4.0 国际许可协议（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/deed.zh-hans)** 发布。

您可以自由地：
- **共享** — 在任何媒介以任何形式复制、发行本作品
- **演绎** — 修改、转换或以本作品为基础进行创作（可用于任何用途，包括商业性用途）

前提是您必须遵守以下条件：
- **署名（BY）** — 给出适当的署名，提供指向本许可协议的链接，并标明是否对原始内容作出了修改。

完整法律文本：[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/legalcode)

### 2. 第三方内容与版权排除（不适用 CC BY 4.0）

- **《勾指起誓》音频与歌词**：词曲版权归原作者 **ilem** 及相关权利方所有。本开源许可**不包含** `勾指起誓.mp3`、`勾指起誓.lrc`、`制作/sound.js`、嵌入音频的独立版 HTML，以及 `score.js` 中的原歌词文本。使用者请自行准备合法的本地音频素材。
- **`muxers.js`**：包含 `mp4-muxer`（Copyright © 2023 Vanilagy）与 `webm-muxer`（Copyright © 2022 Vanilagy），继续遵循其原有的 **MIT License**，不适用 `CC BY 4.0`。
- **上游参考项目**：来源于 [YukinoShelly/Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra) 的原始部分采用 **CC BY 4.0** 协议（作者：`YukinoShelly` / B 站：`@蔡徐影_`，本项目已在其基础上进行了修改与扩写）；涉及 [MushroomFleet/SVG_ShanShui-cli](https://github.com/MushroomFleet/SVG_ShanShui-cli)（MIT License）及 [LingDong-/shan-shui-inf](https://github.com/LingDong-/shan-shui-inf) 的部分遵循各自原协议。
