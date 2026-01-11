# QuickVN

中文|[English](/docs/README_en.md)

## 快速开始

- QuickVN 包含以下预定义的 `resource_type`（资源类型）：
  - `text`：文本文件
  - `choice`：选择文件
  - `opening`：开场文件
  - `background`：背景资源
  - `video`：视频资源
  - `voice`：语音资源
  - `bgm`：背景音乐资源
  - `chara`：角色资源

  还有一个预定义的值 `none`，用于移除已加载的资源（而不是保留在后台）。

- `text` 文件的格式如下：

  ```text
  :标题 资源类型=资源名称
  内容1 类型1=名称1
  内容2 类型1=名称1 类型2=名称2
  ...
  ```

  - 如果 `标题` 为空，则会继承上一个 `text` 条目的标题。
  - `内容` 会作为对话文本显示。
  - `resource_type` 必须是预定义的类型之一。
  - `resource_name` 指定资源路径，相对于目录 `/public/'resource_type's/`。例如：

    `text=scene1/t1.txt` 表示文件 `/public/texts/scene1/t1.txt`。

- `choice` 文件的格式如下：

  ```text
  问题
  选项1 类型1=名称1
  选项2 类型2=名称2
  ...
  ```

- `opening` 文件的格式如下：

  ```text
  主标题
  副标题
  : 类型1=名称1 类型2=名称2 ...
  ```

- `background`、`video`、`voice`、`bgm` 和 `chara` 资源可以在每个 `内容` 或 `选项` 条目之后加载。加载这些资源不会跳转到其他文件。

## 项目设置

- 添加 `index.html` 文件：

  ```html
  <!DOCTYPE html>
  <html lang="">
    <head>
      <meta charset="utf-8" />
      <meta http-equiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width,initial-scale=1.0" />
      <link rel="icon" href="<%= BASE_URL %>favicon.ico" />
      <title><%= htmlWebpackPlugin.options.title %></title>
    </head>
    <body>
      <noscript>
        <strong>
          抱歉，<%= htmlWebpackPlugin.options.title %> 需要启用 JavaScript
          才能正常运行。请启用后继续。
        </strong>
      </noscript>
      <div id="app"></div>
      <!-- 构建后的文件会自动注入 -->
    </body>
  </html>
  ```

- 运行开发服务器：

  ```sh
  npm install
  npm run serve
  ```

- 构建项目：

  ```sh
  npm install
  npm run build
  ```

## `Notes`

- 样式和某些视图是硬编码的，因为这个项目仅用于政治课的大作业。
