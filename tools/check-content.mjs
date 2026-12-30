import { validateContent } from '../src/systems/validate.js';

const requireSources = !process.argv.includes('--no-sources');
const { errors, warnings } = validateContent({ requireSources });
for (const warning of warnings) console.log(`提示：${warning}`);
for (const error of errors) console.error(`错误：${error}`);
console.log(`\n内容校验：${errors.length} 项错误，${warnings.length} 项提示。`);
process.exitCode = errors.length ? 1 : 0;
