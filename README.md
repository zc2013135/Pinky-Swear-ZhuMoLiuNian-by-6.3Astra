# 勾指起誓 · 朱墨流年 v4

<p align="center">
  <b>Pinky Swear · Four Seasons in Vermilion &amp; Ink</b>
</p>

<p align="center">
  <a href="https://creativecommons.org/licenses/by-nc/4.0/">
    <img src="https://img.shields.io/badge/License-CC_BY--NC_4.0-lightgrey.svg" alt="License CC BY-NC 4.0">
  </a>
  <img src="https://img.shields.io/badge/Graphics-SVG_%2B_WebGL2-FFB13B" alt="SVG + WebGL2">
  <img src="https://img.shields.io/badge/Build-Python_3-3776AB?logo=python&logoColor=white" alt="Python 3">
  <img src="https://img.shields.io/badge/Resolution-16%3A9_Scalable-64748B" alt="16:9 Scalable">
  <img src="https://img.shields.io/badge/Default_Export-720p_30fps-8B5CF6" alt="Default Export 720p 30fps">
  <img src="https://img.shields.io/badge/API-WebCodecs-0EA5E9" alt="WebCodecs">
</p>

<p align="center">
  词曲 <b>ilem</b>　·　原唱 <b>洛天依</b>　·　辅助生成 / 修改 <b>GPT-6.3 Astra</b>
</p>

<p align="center">
  <a href="https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra/releases/tag/v4.0.0">下载离线版</a> ·
  <a href="https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra/releases/download/v4.0.0/Pinky-Swear-ZhuMoLiuNian-v4-source-no-audio.zip">下载源码包</a> ·
  <a href="https://www.bilibili.com/video/BV1WjUszEEbG/">参考视频</a> ·
  <a href="https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra">原项目</a> ·
  <a href="#许可协议与二次创作">许可与署名</a>
</p>

---

> 桃枝拂开春晓，雨巷漫过墨桥，寒梅落进青绿千山。
>
> 从两笔相扣的朱墨线条出发，穿过四时长卷与水彩星河，在云雾与灯火里写下从今往后的约定。

《勾指起誓 · 朱墨流年 v4（四时长卷）》是在 [YukinoShelly/Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra)（原动画《勾指起誓 · 星海》）与《勾指起誓 · 朱墨长廊》基础上二次创作的网页端音乐可视化作品，支持 **184 秒完整版**与 **140 秒精简版**双时间轴。

作品结合了本地 SVG 矢量笔画与 WebGL2 片元着色器，无需搭建服务器即可在桌面浏览器中离线观看、替换本地音轨、调整字体并导出视频。

- **参考视频**：[https://www.bilibili.com/video/BV1WjUszEEbG/](https://www.bilibili.com/video/BV1WjUszEEbG/)

## 项目特点

- **矢量 + 着色器混合渲染**　四季近景、远山分层、雨巷拱桥、双燕与江上长卷均由 SVG 笔画生成；水彩星河、纸纹与云雾由 WebGL2 着色器实时绘制，不可用时自动回退至 SVG 星图。
- **双时间轴模式**　提供完整版（`183.53683s`，25 场次）与精简版（`4199/30s`，约 `140s`，19 场次），可随时在右上角切换。
- **无缝镜头过渡**　约 115 秒处地球上沿与下一镜 `second.baseline` 共用同一镜头并连续过渡到墨线；云雾遮罩 `liftMist` 自地球下方漫起，使落下的墨线始终留在雾前。
- **离线观看与本地换歌**　双击即可直接播放，支持点击「换歌」导入或拖入本地音频、视频文件，并提供 `0.1s` 步进音画校时。
- **字体与字幕自由定制**　可分别更换「画面大字」「画面小字」「底部字幕」字体，支持输入本机字体名或载入本地字体文件，仅在当前页面生效，不上传服务器。
- **浏览器端一键导出**　基于 WebCodecs API 默认导出 `1280×720`、`30 fps` 视频（优先 MP4 H.264 + AAC，自动回退 WebM VP8 + Opus）；因主体为 SVG 矢量与程序化着色器，可按 `16:9` 比例缩放导出更高分辨率（如 1080p / 4K）。

## 目录

- [在浏览器观看](#在浏览器观看)
- [播放与快捷操作](#播放与快捷操作)
- [加入本地音乐与音画校时](#加入本地音乐与音画校时)
- [字体与字幕](#字体与字幕)
- [导出视频](#导出视频)
- [手动构建独立版 HTML](#手动构建独立版-html)
- [场次与双时间轴](#场次与双时间轴)
- [项目结构与模块说明](#项目结构与模块说明)
- [许可协议与二次创作](#许可协议与二次创作)
- [致谢](#致谢)

---

## 在浏览器观看

前往 **[Releases（v4.0.0）](https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra/releases/tag/v4.0.0)** 选择以下任意一种方式下载（均**不含**内置原曲音频，请使用新版 **Microsoft Edge** 或 **Google Chrome** 打开）：

| 文件 | 适用场景 |
| --- | --- |
| [Pinky-Swear-ZhuMoLiuNian-v4-offline-no-audio.html](https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra/releases/download/v4.0.0/Pinky-Swear-ZhuMoLiuNian-v4-offline-no-audio.html) | **推荐。** 纯净单文件离线版，双击即可按静音时钟预览完整画面；点击右上角 **「换歌」** 导入本地音频即可配乐播放与导出视频。 |
| [Pinky-Swear-ZhuMoLiuNian-v4-source-no-audio.zip](https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra/releases/download/v4.0.0/Pinky-Swear-ZhuMoLiuNian-v4-source-no-audio.zip) | 手动构建源码包。解压后可直接打开 `index.html` 配合「换歌」使用，或放入合法本地音频后运行 `python build.py` 构建本地单文件版。 |

> 浏览器渲染的实际流畅度取决于设备性能；若环境不支持 WebGL2，星河场景会自动切回原有的 SVG 星图。

---

## 播放与快捷操作

鼠标悬停在进度条上可查看当前时间与对应的场次名称，也可使用以下快捷键控制：

| 操作 | 按键 |
| --- | --- |
| 播放或暂停 | 点击画面、`Space` 或 `K` |
| 全屏 | `F` |
| 沉浸模式（隐藏界面） | `H` |
| 退出沉浸 / 关闭展开面板 | `Esc` |
| 切换歌词显示 | `L` |
| 静音 / 取消静音 | `M` |
| 后退 / 前进 `5` 秒 | `←` / `→` |
| 暂停并逐帧后退 / 前进（`1/30` 秒） | `,` / `.` |
| 回到开头 / 跳至片尾 | `Home` / `End` |
| 跳转关键段落 | `1`（`69s`）、`2`（`112s`）、`3`（`134s`）、`4`（`175s` / 精简版 `132.5s`） |

---

## 加入本地音乐与音画校时

1. 点击右上角 **「换歌」** 选择本地音频或视频文件，或直接将文件拖入播放器窗口。
2. 换歌后默认切换至 **精简版 140 秒**，如需完整长卷可在右上角下拉菜单切回 **完整版 184 秒**（超出所选时长的声音会自动停止）。
3. 点击底部 **「校时」**，可用 **提前 / 延后 / 归零** 按 `0.1 秒` 步进微调声音相对画面的偏移。
4. 在无音频离线版中，点击 **「清除」** 可移除当前本地音轨并回到静音预览模式。

---

## 字体与字幕

点击底部 **「字体」** 面板，可分别设置 **画面大字**、**画面小字** 与 **底部字幕** 的字体：

- 可直接输入本机已安装的字体名（内置常用提示如宋体、楷体、仿宋、黑体、微软雅黑、华文行楷、思源宋体）；
- 也可点击「载入」选取本地 `TTF`、`OTF`、`WOFF`、`WOFF2` 文件（仅在本次打开期间生效，不会上传到任何服务器）；
- 面板内可单独勾选 **显示底部字幕**，或一键 **恢复默认**。

---

## 导出视频

播放器内置基于浏览器 **WebCodecs API** 的导出功能，使用独立的导出时钟，不受实时播放帧率影响：

- 点击底部 **「导出视频」** 导出当前时间轴版本的完整视频；
- 点击右侧 **`▾` → 「从当前位置导出到片尾」** 可仅导出剩余片段；
- 输出规格**默认**为 **`1280×720`、`30 fps`**，优先封装为 **MP4（H.264 + AAC）**，若当前浏览器不支持则自动回退为 **WebM（VP8 + Opus）**；
- 画面主体基于 SVG 矢量（`viewBox="0 0 1280 720"`）与程序化 WebGL2 着色器绘制，理论上可按 `16:9` 比例无损放大导出至 **1080p / 4K** 等分辨率；如需调整内置导出尺寸，可修改 `export.js` 中的 `width` / `height` 参数（或配合无头渲染导出）。

> 导出依赖 `VideoEncoder` / `AudioEncoder` / `VideoFrame` / `AudioData`，请使用新版 Edge 或 Chrome，并在导出期间保持标签页可见。无音频离线版需先通过「换歌」导入本地音频后方可导出。

---

## 手动构建独立版 HTML

本公开仓库与 Release 均不含原曲音频。如需在本地构建内嵌音频的独立单文件版本：

1. 将合法获取的音频命名为 `勾指起誓.mp3`，放入源码根目录（与 `build.py` 同级）。
2. 确保已安装 **Python 3**，在源码目录运行：

```bash
python build.py
```

脚本会完成两项工作：
1. 内联全部 JS 模块并将 `勾指起誓.mp3` 以 Base64 嵌入，在**上一级目录**生成独立版 `勾指起誓·朱墨流年v4.html`。
2. 在 `制作/` 目录下生成 `sound.js`，供分文件版 `index.html` 在本地读取音频。

> 请勿将包含商业歌曲音频的 `勾指起誓.mp3`、`制作/sound.js` 或内嵌音频的成品 HTML 提交至公开仓库或 Release（仓库 `.gitignore` 已默认排除）。

---

## 场次与双时间轴

完整版共 **25 个场次**（`183.53683s`），精简版共用前 **19 个场次**（`4199/30s`，约 `139.97s`）。

<details>
<summary>展开查看完整场次表</summary>

| # | 起点（秒） | 场次 | 意象 | 版本 |
| :---: | :---: | :--- | :--- | :---: |
| 1 | `0.00` | 春晓·初遇 | 燕入画 | 共用 |
| 2 | `9.40` | 桃风·勾指 | 双线相扣 | 共用 |
| 3 | `12.42` | 花信·并书 | 朱墨笔意 | 共用 |
| 4 | `21.80` | 芦汀秋信 | 水墨长卷 | 共用 |
| 5 | `30.90` | 冬夜·檐铃 | 月下飞雪 | 共用 |
| 6 | `38.80` | 夏荷·一瓢水 | 荷塘游鱼 | 共用 |
| 7 | `44.50` | 暮春·竹影 | 比翼 | 共用 |
| 8 | `55.70` | 金秋·初誓 | 鎏金 | 共用 |
| 9 | `64.30` | 蒹葭·远行 | 山水透视 | 共用 |
| 10 | `68.10` | 雪中寒梅 | 没骨花鸟 | 共用 |
| 11 | `83.40` | 辞枝·春回 | 落梅 | 共用 |
| 12 | `89.70` | 青绿千山 | 青绿山水 | 共用 |
| 13 | `95.45` | 锦绣·相连 | 针线 | 共用 |
| 14 | `101.10` | 杏雨·回眸 | 墨桥 | 共用 |
| 15 | `106.93` | 画里乾坤 | 环卷 | 共用 |
| 16 | `110.30` | 星河映月 | 天球 | 共用 |
| 17 | `116.10` | 盛夏·流萤 | 含羞草 | 共用 |
| 18 | `123.46` | 灯火·再誓 | 金契 | 共用 |
| 19 | `129.28` | 相伴 | 地月 | 共用 |
| 20 | `134.80` | 月夜 | 江上灯火 | 完整版 |
| 21 | `141.40` | 穿桥 | 石拱映月 | 完整版 |
| 22 | `150.00` | 入峡 | 千峰烟雨 | 完整版 |
| 23 | `157.42` | 归燕 | 春水人家 | 完整版 |
| 24 | `168.68` | 终誓 | 金契 | 完整版 |
| 25 | `174.50` | 共舞 | 地月 | 完整版 |

</details>

---

## 项目结构与模块说明

```text
.
├── index.html          # 播放器界面与样式入口
├── build.py            # Python 3 单文件构建脚本（输出至上一级目录及 制作/sound.js）
├── score.js            # 场次划分、完整/精简时间轴与歌词时间点
├── rooms.js            # 双燕与后段江上长卷 SVG 几何绘制
├── seasons.js          # 四季近景、山脊、远岸与倒影矢量图版
├── engine.js           # 运笔、歌词、镜头投影、canalLens 与 horizon / mistFront 过渡
├── galaxy.js           # WebGL2 水彩星河、纸纹、云雾着色器与 liftMist 遮罩
├── player.js           # 播放控制、换歌、校时、字体替换与快捷键逻辑
├── export.js           # WebCodecs 帧合成与 MP4 / WebM 导出逻辑
├── muxers.js           # 第三方音视频封装库（MIT License，见下方声明）
├── LICENSE             # CC BY-NC 4.0 国际许可协议全文
├── README.md           # 项目说明文档
└── .gitignore          # 排除本地音频、歌词、构建产物及视频导出
```

- `seasons.js`：绘制四季近景、山脊、远岸和倒影。片头桃枝随推镜移出上沿；雪景里的树木、村屋和积雪位于同一片雪坡上。
- `engine.js`：负责运笔、歌词和镜头投影。雨巷拱桥与岸边屋舍共用 `canalLens`；雪山镜头单独平滑；第一段星河推近前，塔楼随岸线一起淡出；约 115 秒处通过 `horizon` 与下一镜的 `second.baseline` 连续过渡到墨线。
- `rooms.js`：绘制双燕与后段江上长卷。山峰沿用《朱墨长廊》的轮廓和笔触；远、中、近三层山按各自距离视差移动，近处桃枝随镜头向右摇移而从左侧出画。
- `score.js`：记录场次与歌词时间轴，完整版与精简版共用音轨、双燕及歌词逻辑。
- `galaxy.js`：海陆轮廓沿用原画的 `cosmShore`，星带、纸纹和云雾由 WebGL2 着色器实时生成，`liftMist` 负责云雾从地球下方漫起并让最终落下的墨线始终位于雾前；若 WebGL2 不可用，会自动切回 SVG 星图。

> 远景分层与程序化山水思路参考了 `LingDong-/shan-shui-inf` 与 `MushroomFleet/SVG_ShanShui-cli`。本作使用本地 SVG 笔画生成山形、树木和水纹，播放与重建均无需安装这两个项目。

---

## 许可协议与二次创作

### 本项目原创内容：`CC BY-NC 4.0`

除下方列出的第三方内容外，本项目原创的修改、绘制、编排与文档内容均采用 **[知识共享 署名-非商业性使用 4.0 国际许可协议（CC BY-NC 4.0）](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)** 发布。完整协议文本见 [LICENSE](./LICENSE)。

你可以自由地：

- **共享** — 在任何媒介以任何形式复制、发行本作品
- **演绎** — 修改、转换或以本作品为基础进行创作

前提是遵守以下条件：

- **署名（BY）** — 给出适当的署名，提供指向本许可协议的链接，并标明是否对原始内容作出了修改。
- **非商业性使用（NC）** — 不得将本作品用于商业目的。

> 本项目基于采用 `CC BY 4.0` 的 [YukinoShelly/Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra) 修改；上述 `CC BY-NC 4.0` 仅适用于本项目新增与原创修改部分，原项目内容本身仍遵循其原有的 `CC BY 4.0` 协议。

### 署名参考格式

如果你基于本项目进行二创，可以参考以下格式同时标注本项目与原项目：

**中文版本**

```text
原项目：YukinoShelly/Pinky-Swear-svg-by-6.3Astra（CC BY 4.0）
https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra

二创项目：zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra（CC BY-NC 4.0）
https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra
```

**English Version**

```text
Original Project: YukinoShelly/Pinky-Swear-svg-by-6.3Astra (CC BY 4.0)
https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra

Adapted Project: zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra (CC BY-NC 4.0)
https://github.com/zc2013135/Pinky-Swear-ZhuMoLiuNian-by-6.3Astra
```

### ⚠️ 第三方版权声明

本仓库的 `CC BY-NC 4.0` 授权仅适用于本项目作者有权授权的原创修改内容，**不包含**以下第三方内容：

- **《勾指起誓》音频与歌词**：词曲版权归 **ilem** 及相关权利方所有，不包含本地音频 `勾指起誓.mp3`、`勾指起誓.lrc`、`制作/sound.js`、内嵌音频的成品 HTML，以及 `score.js` 中的原歌词文本。公开发布视频或再分发时，请自行确认相关音乐、歌词、字体的授权情况并遵守平台规定。
- **`muxers.js` 封装库**：包含 `mp4-muxer`（Copyright © 2023 Vanilagy）与 `webm-muxer`（Copyright © 2022 Vanilagy），继续遵循其原有的 **MIT License**，文件头部已完整保留原版权与许可声明。
- **上游与参考项目**：源自 [YukinoShelly/Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra) 的原始部分遵循 **CC BY 4.0**（作者：`YukinoShelly` / B 站：`@蔡徐影_`，本项目已在其基础上进行了修改与扩写）；参考的 [MushroomFleet/SVG_ShanShui-cli](https://github.com/MushroomFleet/SVG_ShanShui-cli)（MIT License）与 [LingDong-/shan-shui-inf](https://github.com/LingDong-/shan-shui-inf) 遵循各自原协议。

---

## 致谢

感谢让这部作品得以诞生的每一位创作者与开源作者：

- **YukinoShelly**（B 站：`@蔡徐影_`）— [Pinky-Swear-svg-by-6.3Astra](https://github.com/YukinoShelly/Pinky-Swear-svg-by-6.3Astra) 原项目作者（`CC BY 4.0`）
- **参考视频** — [Bilibili · BV1WjUszEEbG](https://www.bilibili.com/video/BV1WjUszEEbG/)
- **LingDong-** — [shan-shui-inf](https://github.com/LingDong-/shan-shui-inf) 程序化山水思路
- **MushroomFleet** — [SVG_ShanShui-cli](https://github.com/MushroomFleet/SVG_ShanShui-cli)（MIT License）
- **Vanilagy** — `mp4-muxer` & `webm-muxer`（MIT License）
- **ilem** — 《勾指起誓》词曲；**洛天依** — 原唱
- **GPT-6.3 Astra** — 辅助生成与修改

---

<p align="center">
  <sub>勾指起誓 · 朱墨流年 v4</sub>
</p>

<p align="center">
  © 2026 <a href="https://github.com/zc2013135">zc2013135</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>
</p>
