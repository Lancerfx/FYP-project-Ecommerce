const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const targetDir = path.join(process.cwd(), 'components', 'ui');
console.log('Scanning ' + targetDir);

walkDir(targetDir, (filePath) => {
  if (filePath.endsWith('.jsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    // 1. Remove 'type VariantProps' from imports
    // Handle: import { cva, type VariantProps } from ...
    content = content.replace(/,\s*type\s+VariantProps(?=[\s,}])/g, '');
    // Handle: import { type VariantProps, cva } from ... (rare but possible)
    content = content.replace(/type\s+VariantProps\s*,\s*/g, '');
    // Handle: import { type VariantProps } from ... (if it's the only one, should remove line or just make it empty import? - unlikely with cva usually)
    
    // 2. Remove usage in props: & VariantProps<typeof ...>
    // Regex: & VariantProps<[^>]+>
    content = content.replace(/&\s*VariantProps<[^>]+>/g, '');

    if (content !== originalContent) {
      console.log('Fixing ' + filePath);
      fs.writeFileSync(filePath, content, 'utf8');
    }
  }
});
