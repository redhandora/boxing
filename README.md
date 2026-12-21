# RINGSIDE · 拳击自主训练

[打开训练站](https://redhandora.github.io/boxing/)

60 分钟跟练，支持基础和进阶难度，也可以单独选择热身、步法、空击、沙袋、核心强化或放松阶段。内置回合计时器、动作图解和步伐动图。

训练记录保存在当前浏览器中。下载版 PDF 为基础训练手册。

## 部署

静态网站。无需安装依赖。`main` 保存源文件，GitHub Pages 从 `gh-pages` 分支的根目录发布。更新时先提交到 `main`，验证后再将 `gh-pages` 快进到对应的提交。

本地预览可在仓库目录运行 `python3 -m http.server 8000`，打开 http://localhost:8000/ 。
