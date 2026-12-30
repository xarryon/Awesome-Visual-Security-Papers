# PaperScope 维护说明

## 首次上传

- 仅需 GitHub 项目首页时，上传 README.md 到默认分支根目录即可。已有 README 时请先合并内容或另开分支预览。如果 .github 目录下另有 README，GitHub 会优先显示那一份。
- 同时需要检索网页时，另将 index.html、styles.css、data.js、app.js 放在同一发布目录。新建专用仓库可用根目录，在已有项目中也可使用 docs 目录。选择 Settings → Pages → Deploy from a branch，选择相应分支和目录并保存。
- 网页发布后，可将站点地址放在仓库 About 的 Website 栏或 README 顶部。GitHub Pages 通常可被公开访问，发布前请检查目录内容。

## 新增论文

仅维护 Markdown 时，直接修改 README.md 内对应会议的表格并同步修改统计数即可。若同时维护交互网页，建议把 data.js 作为题录来源，并使用下面的脚本重新生成目录。

1. 编辑 data.js，参照现有记录补充一条 JSON。记录之间用英文逗号分隔，最后一条不留逗号。每条需要独立的 id、venue、year、topic、title、authors、tags、url、source。年份为整数，tags 为关键词数组，url 和 source 为 HTTPS 链接。可按需添加 pdf、code 字段。topic 取 d、p、w，依次表示 AI 生成检测、隐私保护、图像水印。
2. 用 Node.js 运行 `node build-readme.mjs YYYY-MM-DD`，将日期换成实际核对日期。脚本会重新写入同目录的 README.md，先保存自己的修改。若在 README 里添加网页链接或其他介绍，建议也改入脚本模板，以便后续保留。
3. 在 index.html 和 app.js 里同步更新网页日期及时间范围。收录 ACM MM 2027 后，移除网页中的待公布提示和入口。浏览器打开 index.html 预览，检查新增记录及原始出处，再提交文件。

脚本用于本地整理，无需安装第三方包。若将网页文件放入 docs 子目录，可在本地同目录生成 README.md 后再把 README.md 复制到仓库根目录。
