# QuickVN

[中文](./docs/README_zh_CN.md)|English

## Quick Start

- QuickVN has several predefined `resource_type`s:
  - `text`: text files
  - `choice`: choice files
  - `opening`: opening files
  - `background`: background resources
  - `video`: video resources
  - `voice`: voice resources
  - `bgm`: background music resources
  - `chara`: character resources

  There is also a predefined value `none`, which removes a loaded resource (instead of keeping it on hold).

- `text` files are structured as follows:

  ```text
  :title resource_type=resource_name
  content1 type1=name1
  content2 type1=name1 type2=name2
  ...
  ```

  - If `title` is empty, it will inherit the title from the last `text` entry.
  - `content` is displayed as dialog text.
  - `resource_type` must be one of the predefined types.
  - `resource_name` specifies the resource path, relative to the directory `/public/'resource_type's/`. For example:

    `text=scene1/t1.txt` refers to the file `/public/texts/scene1/t1.txt`.

- `choice` files follow this format:

  ```text
  question
  choice1 type1=name1
  choice2 type2=name2
  ...
  ```

- `opening` files are formatted as:

  ```text
  main_title
  sub_title
  : type1=name1 type2=name2 ...
  ```

- `background`, `video`, `voice`, `bgm`, and `chara` resources can be loaded after each `content` or `choice` entry. Loading these resources does not trigger navigation to another file.

## Project Setup

- Add an `index.html` file:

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
          We're sorry, but <%= htmlWebpackPlugin.options.title %> does not work
          properly without JavaScript enabled. Please enable it to continue.
        </strong>
      </noscript>
      <div id="app"></div>
      <!-- built files will be auto-injected -->
    </body>
  </html>
  ```

- To run the development server:

  ```sh
  npm install
  npm run serve
  ```

- To build the project:

  ```sh
  npm install
  npm run build
  ```

## `Notes`

- The `style` and some `view` components are hardcoded, because this project is only intended for a political course assignment.
