# 南京大学 · 人工智能导论

[课程主页](https://introai-nju.github.io/) · [2026 春季](https://introai-nju.github.io/?term=sp2026) · [2025 秋季](https://introai-nju.github.io/?term=fall2025)

南京大学智能科学与技术学院，郭兰哲主讲。每个学期可独立查看课程日历、作业与实验、考核方式、教学团队和学习资源。

## 查看和分享

- 在页面右上角选择学期，复制地址栏中的链接即可分享当前学期和栏目。
- 课程日历按周列出教材章节、拓展阅读和任务期限。按 `/` 可搜索课程、阅读材料或作业。
- 课程安排保留该学期的历史日期。作业提交与评分要求请以当学期教师和助教通知为准。

## 资料来源

课程资料来自南大课程网站的 [2026 春季](https://www.lamda.nju.edu.cn/guolz/IntroAI/sp2026/index.html) 和 [2025 秋季](https://www.lamda.nju.edu.cn/guolz/IntroAI/fall2025/index.html)。讲义和实验包主要沿用学校的下载链接。2026 春季第 13、16 讲采用本仓库的课件，2025 秋季第 5、6 讲共用一份课件。两季校园插画以原课程机器人为参考生成。

教师照片来自[郭兰哲个人主页](https://guolz1996.github.io/)，助教照片来自对应学期的课程资料。如需新增成员，请将照片放入 `images/team/`，并在 `data.js` 的 `portraits` 中登记姓名与文件名。

## 更新

这是静态网站，无需构建。可在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后访问 [本地预览](http://127.0.0.1:8000/)。

- 在 `data.js` 增加学期，首项为默认学期。按周填写日期与讲次，`hw` 从 1 编号，`project` 从 0 编号。休课周填写 `break`。
- 在对应学期配置中填写课件例外路径、作业文件名前缀、实验包、助教和考核方式。新增学期时也应核对 `course.js` 中的学期专属说明。
- `images/` 存放插画和站标。用 `style.css`、`icons.js` 与 `course.js` 调整界面及交互。
- GitHub Pages 从 `main` 分支根目录发布。
