import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const extensions = ['.ts', '.tsx'];
const ignoreDirs = ['node_modules', '.next', '.git', 'scripts', 'dist', 'build'];

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!ignoreDirs.includes(file)) {
        arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      if (extensions.includes(path.extname(file))) {
        arrayOfFiles.push(fullPath);
      }
    }
  });

  return arrayOfFiles;
}

function stripTypeScript(content) {
  // Remove interfaces
  content = content.replace(/interface\s+\w+\s*\{[\s\S]*?\}/g, '');
  
  // Remove types
  content = content.replace(/type\s+\w+\s*=\s*[\s\S]*?;/g, '');
  
  // Remove import type
  content = content.replace(/import type\s*\{[\s\S]*?\}\s*from\s*['"].*['"];?/g, '');
  
  // Remove simple type annotations in functions: function(a: string, b: number)
  // This is a naive regex and might need manual cleanup for complex cases
  // Removing ": Type" patterns is risky with object literals, so we'll be conservative.
  
  // Remove generic parameters <T> in function calls or definitions
  // content = content.replace(/<[A-Z][A-Za-z0-9]*>/g, ''); // Too risky with JSX
  
  // Remove "as Type"
  content = content.replace(/\s+as\s+[A-Z]\w+(\[\])?/g, '');

  // Remove type annotation from variable declaration: const x: Type = ...
  content = content.replace(/(\w+)\s*:\s*[A-Z]\w+(\[\])?/g, '$1');

  // Specific fix for React Functional Components props: ({ prop }: Props) -> ({ prop })
  content = content.replace(/\}:\s*[A-Z]\w+/g, '}');
  
  // Remove "readonly" keyword
  content = content.replace(/readonly\s+/g, '');

  return content;
}

const files = getAllFiles(rootDir);

console.log(`Found ${files.length} files to migrate.`);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Basic TS stripping
  // 1. Remove interfaces and types (multiline)
  content = content.replace(/export\s+interface\s+[a-zA-Z0-9_]+\s*(?:extends\s+[a-zA-Z0-9_.,\s]+\s*)?\{[\s\S]*?\}/gm, '');
  content = content.replace(/interface\s+[a-zA-Z0-9_]+\s*(?:extends\s+[a-zA-Z0-9_.,\s]+\s*)?\{[\s\S]*?\}/gm, '');
  content = content.replace(/export\s+type\s+[a-zA-Z0-9_]+\s*=\s*[\s\S]*?;/gm, '');
  content = content.replace(/type\s+[a-zA-Z0-9_]+\s*=\s*[\s\S]*?;/gm, '');

  // 2. Remove imports that are likely types (naive check)
  // content = content.replace(/import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]/g, (match, imports, source) => {
  //     // Keep it for now, blindly removing might break things if value imports are mixed
  //     return match;
  // });

  // 3. Remove generics from useState<Type>(...)
  content = content.replace(/useState\s*<[^>]+>\s*\(/g, 'useState(');
  
  // 4. Remove return types form functions: ): Type {
  content = content.replace(/\)\s*:\s*[a-zA-Z0-9_<>\[\]]+\s*\{/g, ') {');
  
  // 5. Remove ": Type" from function arguments
  // This is hard to regex perfectly. 
  // Strategy: match "identifiers : Type" inside parenthesis?
  // Let's do common specific ones found in this codebase
  content = content.replace(/:\s*UserAuthFormProps/g, '');
  content = content.replace(/:\s*ToasterProps/g, '');
  content = content.replace(/:\s*ProductCardProps/g, '');
  content = content.replace(/:\s*React\.ReactNode/g, '');
  content = content.replace(/:\s*Metadata/g, '');
  content = content.replace(/:\s*FormData/g, '');
  content = content.replace(/:\s*any/g, '');
  content = content.replace(/:\s*string/g, '');
  content = content.replace(/:\s*number/g, '');
  content = content.replace(/:\s*boolean/g, '');
  content = content.replace(/<FormData>/g, '');
  
  // 6. Fix "import type"
  content = content.replace(/import type /g, 'import ');

  // 7. Remove double blank lines left by removals
  content = content.replace(/\n\s*\n\s*\n/g, '\n\n');

  const ext = path.extname(file);
  const newExt = ext === '.tsx' ? '.jsx' : '.js';
  const newPath = file.replace(ext, newExt);

  fs.writeFileSync(newPath, content);
  fs.unlinkSync(file);
  console.log(`Migrated: ${path.basename(file)} -> ${path.basename(newPath)}`);
});

console.log('Migration complete.');
