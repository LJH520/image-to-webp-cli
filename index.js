const sharp = require('sharp');
const { glob } = require('glob');
const path = require('path');
const fs = require('fs/promises');

const args = process.argv.slice(2);
const shouldDeleteOriginal = args.includes('--delete') || args.includes('-d');
const inputDirArg = args.find((arg) => arg.startsWith('--dir='));
const qualityArg = args.find((arg) => arg.startsWith('--quality='));

const inputDir = inputDirArg ? inputDirArg.split('=')[1] : './images';
const quality = qualityArg ? Number(qualityArg.split('=')[1]) : 80;

async function convertToWebp() {
  // 匹配当前目录下所有子目录中的 png 和 jpg 文件
  const files = await glob(`${inputDir}/**/*.{png,jpg,jpeg}`, {
    ignore: 'node_modules/**',
    nodir: true,
  });

  if (!files.length) {
    console.log('没有找到可转换的图片');
    return;
  }

  await Promise.all(files.map(async (file) => {
    const outputPath = path.join(
      path.dirname(file),
      `${path.basename(file, path.extname(file))}.webp`,
    );

    try {
      await sharp(file)
        .webp({ quality }) // 设置质量
        .toFile(outputPath);

      console.log(`已转换: ${outputPath}`);

      if (shouldDeleteOriginal) {
        await fs.unlink(file);
        console.log(`已删除原图: ${file}`);
      }
    } catch (err) {
      console.error(`转换失败 ${file}:`, err);
    }
  }));
}

convertToWebp().catch((err) => {
  console.error('执行失败:', err);
  process.exitCode = 1;
});
