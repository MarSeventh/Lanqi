<div align="center">
  <img src="extension/assets/lanqi128.png" width="80" alt="岚栖">
  <h1>岚栖 · 新标签页</h1>
  <p>给 Microsoft Edge 新标签页换上喜欢的壁纸，搭配玻璃时钟、搜索框和分组快捷方式。</p>
  <p>
    <a href="https://microsoftedge.microsoft.com/addons/detail/%E5%B2%9A%E6%A0%96-%C2%B7-%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/dpjkceacnelpjojiajkaijdjppmjjcag"><strong>从 Edge 商店安装</strong></a> ·
    <a href="https://github.com/MarSeventh/Lanqi/releases/latest/download/Lanqi-Edge.zip">下载 ZIP</a> ·
    <a href="#本地安装">本地安装</a> ·
    <a href="https://marseventh.github.io/Lanqi/">产品介绍</a> ·
    <a href="https://marseventh.github.io/Lanqi/privacy/">隐私政策</a> ·
    <a href="https://github.com/MarSeventh/Lanqi/issues">问题反馈</a>
  </p>
  <a href="https://marseventh.github.io/Lanqi/#demo">
    <img src="preview/motion.webp" width="864" alt="岚栖演示，玻璃时钟逐位滚动、快捷方式收放与分组、搜索引擎切换和壁纸设置">
  </a>
</div>

| 浅色 · 雪山暮色 | 深色 · 银河 |
| :---: | :---: |
| ![雪山暮色下的玻璃时钟、搜索框和常用网站](docs/media/light.jpg) | ![银河壁纸下的深色搜索框与显示秒数的玻璃时钟](docs/media/dark.jpg) |

## 功能

- **玻璃外观**　时钟、搜索框和设置面板透出壁纸的色彩，深浅色可跟随系统切换。背景可选六张内置壁纸、纯色或自己的照片。
- **时间与日期**　分别设置时间和日期是否显示，选择 12 或 24 小时制，按需显示秒数。数字逐位滚动，支持系统的「减少动态效果」。
- **搜索与直达**　在 Google、必应、百度和 DuckDuckGo 之间切换，用 HTTPS 模板添加站内搜索，或直接输入网址。搜索设置只影响岚栖的搜索框。
- **分组快捷方式**　拖动排序，右键编辑，点击分类栏右侧的九宫格跨分类查找网站。收起后，点击搜索框下方的箭头即可展开，也可以在设置中完全隐藏快捷方式。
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

## 许可

原创代码、文档及项目图标采用 [GNU GPL v3.0](LICENSE)（GPL-3.0-only）。第三方照片、网站图标和字体适用各自的许可及商标规则，详见 [素材说明](extension/NOTICE.md)。

## 致谢

感谢 [LINUX DO](https://linux.do/u/marseventh/summary) 社区的朋友们一直以来的分享与交流。
