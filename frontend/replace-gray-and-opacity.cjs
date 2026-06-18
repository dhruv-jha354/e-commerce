const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

let modifiedFiles = [];

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Replace slate with gray
  content = content.replace(/bg-slate-/g, 'bg-gray-');
  content = content.replace(/text-slate-/g, 'text-gray-');
  content = content.replace(/border-slate-/g, 'border-gray-');
  content = content.replace(/ring-slate-/g, 'ring-gray-');
  content = content.replace(/divide-slate-/g, 'divide-gray-');
  content = content.replace(/via-slate-/g, 'via-gray-');
  content = content.replace(/from-slate-/g, 'from-gray-');
  content = content.replace(/to-slate-/g, 'to-gray-');

  // Strip translucent backgrounds
  content = content.replace(/bg-white\/(50|60|70|80|90)/g, 'bg-white');
  content = content.replace(/bg-gray-900\/(30|40|50|60|70|80|90)/g, 'bg-gray-800'); // Use 800 instead of 900 for overlays/cards
  content = content.replace(/bg-gray-800\/(30|40|50|60|70|80|90)/g, 'bg-gray-800');
  content = content.replace(/bg-black\/(30|40|50|60|70|80|90)/g, 'bg-gray-900');
  
  // Replace mix-blend or pure opacity that causes washed out looks
  content = content.replace(/\bopacity-(20|30|40|50|60|70|80)\b/g, '');
  content = content.replace(/\bmix-blend-overlay\b/g, '');
  content = content.replace(/\bmix-blend-multiply\b/g, '');

  if (content !== originalContent) {
    // Clean up double spaces caused by removing opacity/mix-blend
    content = content.replace(/\s{2,}/g, ' ');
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
