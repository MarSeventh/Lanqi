<div align="center">
  <img src="extension/assets/lanqi128.png" width="86" alt="岚栖">
  <h1>岚栖 · 新标签页</h1>
  <p>为 Microsoft Edge 设计的起始页，按你的习惯布置壁纸、搜索和常用网站。</p>
  <p><a href="#本地安装">本地安装</a> · <a href="PRIVACY.md">隐私政策</a> · <a href="https://github.com/MarSeventh/Lanqi/issues">问题反馈</a></p>
</div>

| 浅色 · 雪山暮色 | 深色 · 银河 |
| :---: | :---: |
| ![浅色新标签页，雪山和云海前方是搜索框与分组快捷方式](preview/light.jpg) | ![深色新标签页，星空下显示时钟和搜索框](preview/dark.jpg) |

## 功能

- **壁纸与外观**　内置六张风景壁纸，也可以使用纯色或本地照片，调整明暗和模糊度。外观可跟随系统，时钟和快捷方式可单独隐藏。
- **搜索与直达**　在 Google、必应、百度和 DuckDuckGo 之间切换，或用 HTTPS 模板添加站内搜索。输入网址可直达目标网页。页内搜索设置仅对岚栖生效。
- **分组快捷方式**　按场景整理网站，拖动图标调整顺序，右键编辑分类或网站。左上角的九宫格可跨分类查找。
- **本地保存**　设置和快捷方式保存在当前 Edge 配置文件中。上传的壁纸只保存在设备上。提交搜索时，浏览器会将搜索词发送至所选服务。

## 本地安装

1. [下载源码 ZIP](https://github.com/MarSeventh/Lanqi/archive/refs/heads/main.zip) 并解压，或克隆仓库。
2. 在 Edge 中打开 `edge://extensions/`，启用「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择仓库中的 **`extension` 文件夹**。该目录内直接包含 `manifest.json`。
4. 打开新标签页。如 Edge 提示确认更改，选择保留。若要让 Edge 启动时显示岚栖，在启动设置中选择「打开新标签页」。

保留已加载的目录。更新时在原位置替换文件，然后在扩展管理页点击「重新加载」。移除扩展可能会清除本地设置。

## 开发

项目使用 Manifest V3 和原生 HTML、CSS、JavaScript，无需构建或安装运行依赖。修改 `extension/` 后重新加载扩展并打开新标签页。打包时在 `extension/` 内执行以下命令，让清单位于 ZIP 根目录。

```sh
zip -r ../Lanqi-Edge.zip manifest.json _locales index.html style.css app.js data.js assets LICENSE NOTICE.md -x '*/.DS_Store'
```

隐私政策的 [Markdown 版本](PRIVACY.md) 和 [静态网页](docs/index.html) 应同步更新。

## 许可

原创代码、文档及项目图标采用 [GNU GPL v3.0](LICENSE)（GPL-3.0-only）。第三方壁纸和网站图标适用各自的许可及商标规则，详见 [素材说明](extension/NOTICE.md)。
