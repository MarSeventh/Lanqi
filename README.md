<div align="center">
  <img src="extension/assets/lanqi128.png" width="80" alt="岚栖">
  <h1>岚栖 · 新标签页</h1>
  <p>给 Microsoft Edge 换一张喜欢的壁纸，把常用网站、搜索和时钟放在一起。</p>
  <p>
    <a href="https://github.com/MarSeventh/Lanqi/releases/latest/download/Lanqi-Edge.zip"><strong>下载最新版扩展</strong></a> ·
    <a href="#本地安装">安装方法</a> ·
    <a href="https://marseventh.github.io/Lanqi/">产品介绍</a> ·
    <a href="https://marseventh.github.io/Lanqi/privacy/">隐私政策</a> ·
    <a href="https://github.com/MarSeventh/Lanqi/issues">问题反馈</a>
  </p>
  <a href="https://marseventh.github.io/Lanqi/#demo">
    <img src="preview/motion.webp" width="864" alt="岚栖演示，逐位滚动的时钟、快捷方式收放、分组、搜索切换和深浅色外观">
  </a>
  <p><a href="https://marseventh.github.io/Lanqi/#demo">观看完整版宣传片 · 21 秒</a></p>
</div>

## 界面预览

| 浅色 · 雪山暮色 | 深色 · 银河与秒钟 |
| :---: | :---: |
| ![浅色外观下的时钟、搜索框和常用网站](docs/media/light.jpg) | ![星空壁纸下显示秒数的深色时钟](docs/media/dark.jpg) |
| **工作 · 常用网站分组** | **收起快捷方式 · 松林湖畔** |
| ![切换到工作分类后的快捷方式](docs/media/work.jpg) | ![收起网站和分类后保留展开入口](docs/media/folded.jpg) |

- **时钟与外观**　选择 12 或 24 小时制，按需显示秒数。数字逐位滚动，支持系统的「减少动态效果」。六张内置壁纸、纯色或自己的照片都可以搭配深浅色外观。
- **搜索与直达**　在 Google、必应、百度和 DuckDuckGo 之间切换，用 HTTPS 模板添加站内搜索，或直接输入网址。搜索设置只影响岚栖的搜索框。
- **分组快捷方式**　拖动排序，右键编辑，在九宫格中跨分类查找网站。分类栏右侧的箭头可以收起整组网站，设置中也能完全隐藏快捷方式。
- **本地保存**　偏好、快捷方式和上传的图片保存在当前 Edge 配置文件中。提交搜索时，搜索词直接发送给所选服务。

## 本地安装

1. [下载 Lanqi-Edge.zip](https://github.com/MarSeventh/Lanqi/releases/latest/download/Lanqi-Edge.zip)，解压到准备长期保留的文件夹。
2. 在 Edge 地址栏打开 `edge://extensions/`，启用「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择解压后直接包含 `manifest.json` 的文件夹。
4. 打开新标签页。如 Edge 提示确认更改，选择保留。要在启动时显示岚栖，可在 Edge 启动设置中选择「打开新标签页」。

更新时用新版 ZIP 内的文件覆盖原目录，再在扩展管理页点击「重新加载」。移除扩展可能会清除本地设置。

## 开发与发布

项目使用 Manifest V3 和原生 HTML、CSS、JavaScript。开发时直接加载 `extension/`，无需构建或安装运行依赖。

修改 `extension/manifest.json` 的版本并提交后，推送对应的版本标签（例如 `v1.1.0`）。[Release 工作流](.github/workflows/release.yml) 验证标签和清单版本，检查脚本及资源，将该提交中的 `extension/` 内容打包为 `Lanqi-Edge.zip` 并发布到 GitHub Releases。

GitHub Pages 从 `main` 的 `docs/` 目录发布。数据处理方式发生变更时，请同步更新 [隐私政策原文](PRIVACY.md) 和 [网页版本](docs/privacy/index.html)。

## 许可

原创代码、文档及项目图标采用 [GNU GPL v3.0](LICENSE)（GPL-3.0-only）。第三方照片、网站图标和字体适用各自的许可及商标规则，详见 [素材说明](extension/NOTICE.md)。
