const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

let modifiedFiles = [];
let replacedClasses = new Set();

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Replace gray with slate
  content = content.replace(/bg-gray-/g, 'bg-slate-');
  content = content.replace(/text-gray-/g, 'text-slate-');
  content = content.replace(/border-gray-/g, 'border-slate-');
  content = content.replace(/ring-gray-/g, 'ring-slate-');
  content = content.replace(/divide-gray-/g, 'divide-slate-');
  content = content.replace(/via-gray-/g, 'via-slate-');
  content = content.replace(/from-gray-/g, 'from-slate-');
  content = content.replace(/to-gray-/g, 'to-slate-');

  // Let's also restore the dark mode classes if they were missing or ensure they are present.
  // We want Light to be white/slate. Dark to be slate-900/slate-800.
  // The classes we had like dark:bg-gray-900 will now be dark:bg-slate-900.
  // This is correct according to the user's design system.

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    modifiedFiles.push(filePath);
  }
}

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
      replaceInFile(fullPath);
    }
  }
}

traverse(srcDir);

console.log("MODIFIED_FILES:", modifiedFiles);
