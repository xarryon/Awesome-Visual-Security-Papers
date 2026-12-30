# PaperScope 维护说明

## 首次上传

- 仅需 GitHub 项目首页时，将 README.md 和宣传图 visual-security.png 放在默认分支的根目录。已有 README 时请先合并内容或另开分支预览。如果 .github 目录下另有 README，GitHub 会优先显示那一份。
- 同时需要检索网页时，另将 index.html、styles.css、data.js、app.js 放在同一发布目录。新建专用仓库可用根目录，在已有项目中也可使用 docs 目录。选择 Settings → Pages → Deploy from a branch，选择相应分支和目录并保存。
- 网页发布后，可将站点地址放在仓库 About 的 Website 栏或 README 顶部。GitHub Pages 通常可被公开访问，发布前请检查目录内容。

## 新增论文

仅维护 Markdown 时，在对应会议和研究方向下编辑论文表格，并同步更新方向、会议和目录中的篇数。两层 `<details>` 都不加 `open`，以便默认折叠。若同时维护检索网页，建议更新 data.js，并用脚本重新生成目录。

1. 编辑 data.js，参照现有记录补充一条 JSON。记录之间用英文逗号分隔，最后一条不留逗号。每条需要独立的 id、venue、year、topic、title、authors、tags、url、source。年份为整数，tags 为关键词数组。url 是论文标题链接，source 用于核对收录依据，两者均使用 HTTPS。资源栏仅显示已填写的 pdf、code 链接。topic 取 d、p、w，依次表示 AI视觉生成检测、隐私保护、视觉水印。
2. 用 Node.js 运行 `node build-readme.mjs YYYY-MM-DD`，将日期换成实际核对日期。脚本会重新写入同目录的 README.md，先保存自己的修改。若在 README 里添加网页链接或其他介绍，建议也改入脚本模板，以便后续保留。
3. 在 index.html 和 app.js 里同步更新网页日期及时间范围。收录 ACM MM 2027 后，移除网页中的待公布提示和入口。浏览器打开 index.html 预览，检查新增记录及原始出处，再提交文件。

脚本用于本地整理，无需安装第三方包。若将网页文件放入 docs 子目录，可在本地同目录生成 README.md 后再把 README.md 复制到仓库根目录。
