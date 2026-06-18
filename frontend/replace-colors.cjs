const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function replaceColorsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Replace gradients
  content = content.replace(/bg-gradient-to-[a-z]+\s+from-indigo-\d+\s+to-purple-\d+/g, 'bg-blue-600');
  content = content.replace(/bg-gradient-to-[a-z]+\s+from-indigo-\d+\/\[?[0-9a-zA-Z.]+\]?\s+to-purple-\d+\/\[?[0-9a-zA-Z.]+\]?/g, 'bg-blue-600/20');
  
  // Specific hero gradient
  content = content.replace(/bg-gradient-to-r from-indigo-400 to-purple-400/g, 'text-blue-500');
  
  // Replace remaining indigo with blue
  content = content.replace(/indigo-/g, 'blue-');
  
  // Replace remaining purple with blue (or remove)
  content = content.replace(/purple-/g, 'blue-');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
  }
}

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
      replaceColorsInFile(fullPath);
    }
  }
}

traverse(srcDir);
console.log('Done replacing colors.');
