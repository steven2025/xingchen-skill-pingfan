# 平方轮椅出海记 · 跨文化沟通破局之道（互动决策案例）

教学案例《平方轮椅出海记：跨文化沟通破局之道》（中国管理案例共享中心案例库，王颖晖、石玥莹、廖茂君、朱剑撰写）的互动改编版：3 个海外市场场景 / 6 条决策分支 / 43 段晓晓女声旁白，含原文弹窗、场景反思题与教师讲评卡。页面可完全离线运行。

## 在线访问（GitHub Pages 部署）

本目录就是一个可直接发布的静态站点，全部资源使用相对路径。发布步骤：

1. 在 GitHub 新建仓库（建议仓库名：`pingfang-wheelchair-case`，公开仓库才能免费开 Pages）
2. 把本目录下**所有文件**（含 `assets/`、`audio/` 两个子文件夹）上传到仓库根目录
   - 命令行方式：
     ```bash
     git init
     git add .
     git commit -m "平方轮椅出海记 互动决策案例 v1"
     git branch -M main
     git remote add origin https://github.com/<你的用户名>/pingfang-wheelchair-case.git
     git push -u origin main
     ```
3. 仓库 → Settings → Pages → Build and deployment → Source 选 **Deploy from a branch**，Branch 选 **main / (root)**，保存
4. 等待 1–2 分钟，访问静态链接（格式）：
   - `https://<你的用户名>.github.io/pingfang-wheelchair-case/`

> 首次部署后如页面样式异常，用 Ctrl+F5 强刷一次即可。

## 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 播放器主页面（双击即可离线打开） |
| `case-data.js` | 互动脚本：开场、3 场景、6 分支、反思题、路径对比 |
| `captions.js` | 字幕文本 + 音频时长（由 narration.json 生成） |
| `case-text.js` | 「案例原文」弹窗数据（按 PDF 原文节选） |
| `narration.json` | 旁白分镜文本源文件（用于重新生成音频） |
| `case-brief.json` | 课程 / 知识点 / 音色等设计参数 |
| `audio/` | 43 段 mp3 旁白 |
| `assets/` | 9 张商务扁平插画（4 背景 + 5 人物定妆照） |
| `教师讲评卡.md` | 教师用讲评卡（决策对应关系、反思题答案、知识点覆盖表） |
| `.nojekyll` | 关闭 GitHub Pages 的 Jekyll 处理，保证 js/mp3 原样下发 |

## 快速演示参数

- `?fast=1`：静音加速（流程演示）
- `?cd=2`：把开场倒计时缩短为 2 秒

## 版权与使用范围

- 案例原文版权归原撰写者与中国管理案例共享中心所有，本页面开头与「案例原文」弹窗均已署名；本案例只供课堂讨论之用
- **公开部署前请确认你有权将案例节选放到公开网络**（案例授权条款涉及信息网络传播权）；如不确定，建议改用私有仓库（Pages 需 GitHub Pro 及以上）或移除 `case-text.js` 后再发布（原文弹窗会显示"未提供"提示，其余功能不受影响）

> AI生成
