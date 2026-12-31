// 构建单文件版：将 dev.html 引用的样式与整个 ES Modules 应用内联进 index.html。
// 这样用户可以直接双击 index.html（file://）游玩，不需要启动 Node 服务器。
// 只有修改源码后重新构建时才需要开发依赖 esbuild；运行成品不需要 node_modules。
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname, join } from 'node:path';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = await readFile(join(root, 'dev.html'), 'utf8');
const CSS_FILES = [
  'src/styles.css',
  'src/ui/styles/shell.css',
  'src/ui/styles/lexicon.css',
  'src/ui/styles/annex.css',
  'src/ui/styles/browse.css',
  'src/ui/styles/decisions.css',
];
const cssParts = [];
for (const file of CSS_FILES) {
  let text;
  try {
    text = await readFile(join(root, file), 'utf8');
  } catch (error) {
    if (file === 'src/styles.css') throw error;
    throw new Error(`缺少样式文件 ${file}：${error.message}`);
  }
  cssParts.push(`/* ${file} */\n${text}`);
}
const css = cssParts.join('\n');
const result = await build({
  absWorkingDir: root,
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: ['es2020', 'chrome100', 'edge100', 'firefox100', 'safari15'],
  write: false,
  minify: true,
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'warning',
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const cssSafe = css.replace(/<\/style/gi, '<\\/style');

let html = template;
const linkRe = /<!-- css:start -->[\s\S]*?<!-- css:end -->/;
const scriptRe = /<script\s+type="module"\s+src="[^"]*"><\/script>/;
if (!linkRe.test(html) || !scriptRe.test(html)) {
  throw new Error('dev.html 缺少预期的样式或模块脚本引用，无法内联。');
}
// 用函数替换，避免压缩后的 JS/CSS 里出现 $&、$' 等被 String.replace 当成替换模式。
html = html.replace(linkRe, () => `<style>\n${cssSafe}\n</style>`);
html = html.replace(scriptRe, () => `<script>\n${js}\n</script>`);
if (/<(?:script|link)[^>]+(?:src|href)="\/src\//.test(html) || /<script[^>]+type="module"/.test(html)) {
  throw new Error('构建后仍残留对 /src 模块的引用。');
}
await writeFile(join(root, 'index.html'), html, 'utf8');
console.log(`已生成独立 index.html：${Buffer.byteLength(html, 'utf8')} 字节（可直接双击运行；dev.html 用于模块开发）。`);
