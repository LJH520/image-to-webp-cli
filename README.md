# Image to WebP Converter

一个基于 Node.js、Sharp 的图片批量转换脚本。它会递归扫描指定目录下的 `.png`、`.jpg`、`.jpeg` 图片，并在原图片所在目录输出同名 `.webp` 文件。

## 功能

- 批量转换 PNG/JPG/JPEG 为 WebP
- 默认输出到原图片所在目录
- 支持递归处理子目录
- 支持自定义输入目录
- 支持自定义 WebP 质量
- 支持通过参数控制是否删除原图

## 安装

```bash
npm install
```

## 使用方法

默认转换 `./images` 目录下的图片，保留原图：

```bash
node index.js
```

转换成功后删除原图：

```bash
node index.js --delete
```

也可以使用短参数：

```bash
node index.js -d
```

指定转换目录：

```bash
node index.js --dir=./images
```

指定 WebP 质量，默认是 `80`：

```bash
node index.js --quality=90
```

组合使用：

```bash
node index.js --dir=./images --quality=80 --delete
```

## 参数说明

| 参数             | 说明                 | 默认值     |
| ---------------- | -------------------- | ---------- |
| `--dir=目录`     | 指定要扫描的图片目录 | `./images` |
| `--quality=数字` | 指定 WebP 输出质量   | `80`       |
| `--delete`       | 转换成功后删除原图   | 不删除     |
| `-d`             | `--delete` 的短参数  | 不删除     |

## 输出规则

脚本会在原图片所在目录输出同名 `.webp` 文件。

例如：

```text
images/home/banner.png
```

会输出为：

```text
images/home/banner.webp
```

如果使用了 `--delete` 或 `-d`，转换成功后会删除：

```text
images/home/banner.png
```

## 注意事项

- 删除原图只会在对应图片转换成功后执行。
- 如果目标目录里已经存在同名 `.webp` 文件，它可能会被覆盖。
- 建议第一次使用时不要加 `--delete`，确认结果无误后再删除原图。

## GitHub 项目名建议

推荐项目名：

```text
image-to-webp-cli
```

其他可选名称：

- `batch-webp-converter`
- `webp-batch-converter`
- `local-image-webp`
- `sharp-webp-cli`
- `img2webp`
