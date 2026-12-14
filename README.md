# 南京大学 · 人工智能导论

[课程主页](https://introai-nju.github.io/) · [2026 春季](https://introai-nju.github.io/?term=sp2026) · [2025 秋季](https://introai-nju.github.io/?term=fall2025)

南京大学智能科学与技术学院，郭兰哲主讲。每个学期可独立查看课程日历、作业与实验、考核方式、教学团队和学习资源。

## 查看和分享

- 在页面右上角选择学期，复制地址栏中的链接即可分享当前学期和栏目。
- 课程日历按周列出教材章节、拓展阅读和任务期限。按 `/` 可搜索课程、阅读材料或作业。
- 课程安排保留该学期的历史日期。作业提交与评分要求请以当学期教师和助教通知为准。

## 课程文件

`sp2026/` 与 `fall2025/` 分别存放两个学期的课件、理论作业、指定阅读、课堂示例、实验说明与附件。2025 秋季第 5、6 讲共用一份课件。两季校园插画以课程机器人为参考生成。

2026 春季的两个大型实验包托管在[本仓库的 Releases](https://github.com/IntroAI-NJU/introai-nju.github.io/releases/tag/sp2026-data)，网页可直接下载。仅下载仓库源码时，这两个附件需另行获取。

| 文件 | 用途 | SHA-256 |
| --- | --- | --- |
| [project-3.zip](https://github.com/IntroAI-NJU/introai-nju.github.io/releases/download/sp2026-data/project-3.zip) | 实验 3 代码和图像分类数据 | `06aceb6b7d6339ee664c5dc7928f6af9290a55fff607979264a2b5ca078cc3a6` |
| [tworoom_student_data.zip](https://github.com/IntroAI-NJU/introai-nju.github.io/releases/download/sp2026-data/tworoom_student_data.zip) | 实验 5 附加题的权重和数据集 | `d581f04f0fa54b3f5141b1ab549de0aed09b6d090b05738efeb0f689b9a9fb13` |

教师照片来自[郭兰哲个人主页](https://guolz1996.github.io/)，助教照片来自对应学期的课程资料。如需新增成员，请将照片放入 `images/team/`，并在 `data.js` 的 `portraits` 中登记姓名与文件名。

## 更新

这是静态网站，无需构建。可在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后访问 [本地预览](http://127.0.0.1:8000/)。

- 在 `data.js` 增加学期，首项为默认学期。按周填写日期与讲次，`hw` 从 1 编号，`project` 从 0 编号。休课周填写 `break`。
- 课件默认读取学期目录中的 `slides/lecN.pdf`，`slides` 配置可指定讲次复用。作业前缀由 `hwPrefix` 指定，实验说明为 `projectN.html`，教学文件按目录和文件名区分大小写。
- 在学期配置中填写实验包、助教和考核方式。大型附件可放入 Releases，并在 `downloads` 中登记完整链接，同时更新对应实验说明。
- 修改样式或脚本后，同步更新 HTML 内的资源版本号。
- `images/` 存放插画和站标。用 `style.css`、`icons.js` 与 `course.js` 调整界面及交互。
- GitHub Pages 从 `main` 分支根目录发布。
