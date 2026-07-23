import {copyFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const files = [
  'jetbrains-mono-latin-400-normal.woff2',
  'jetbrains-mono-latin-600-normal.woff2',
  'jetbrains-mono-latin-700-normal.woff2',
];

const srcDir = join(root, 'node_modules', '@fontsource', 'jetbrains-mono', 'files');
const destDir = join(root, 'public', 'fonts');

mkdirSync(destDir, {recursive: true});

for (const file of files) {
  copyFileSync(join(srcDir, file), join(destDir, file));
}

console.log(`Copied ${files.length} font files to public/fonts`);
