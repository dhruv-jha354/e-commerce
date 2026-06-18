const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

let modifiedFiles = [];
let replacedClasses = new Set();

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Track what we replace
  const matchAndTrack = (regex, replacement) => {
    const matches = content.match(regex);
    if (matches) {
      matches.forEach(m => replacedClasses.add(m));
      content = content.replace(regex, replacement);
    }
  };

  // Replace gradients
  matchAndTrack(/bg-gradient-to-[a-z]+\s+from-[a-z]+-\d+\s+to-[a-z]+-\d+/g, 'bg-blue-600');
  matchAndTrack(/bg-gradient-to-[a-z]+\s+from-[a-z]+-\d+\/\[?[0-9a-zA-Z.]+\]?\s+to-[a-z]+-\d+\/\[?[0-9a-zA-Z.]+\]?/g, 'bg-blue-600');
  
  // Also just general bg-gradient-to
  matchAndTrack(/bg-gradient-to-[a-z]+/g, '');
  matchAndTrack(/from-[a-z]+-\d+\/?[^\s]*/g, '');
  matchAndTrack(/via-[a-z]+-\d+\/?[^\s]*/g, '');
  matchAndTrack(/to-[a-z]+-\d+\/?[^\s]*/g, '');

  // But wait, the hero section has `from-white via-white/90 to-transparent` or `from-gray-900 via-gray-900/80 to-transparent` which ARE gradients but allowed.
  // The user says "Remove every purple/indigo color, gradient, border, shadow, and accent from the entire codebase."
  // And "No purple anywhere."
  // So I should specifically target purple/indigo/violet gradients, not ALL gradients.

  // Let's reset the above aggressive gradient replacement and be specific:
}

function specificReplace(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  const track = (matchStr) => replacedClasses.add(matchStr);

  const replacer = (match) => {
    track(match);
    // Convert to blue or slate depending on context
    if (match.includes('purple') || match.includes('indigo') || match.includes('violet')) {
      return match.replace(/purple|indigo|violet/g, 'blue');
    }
    return match;
  };

  // Replace any class containing purple, indigo, or violet
  content = content.replace(/\b([a-z]+-)?(purple|indigo|violet)-\d+(\/[^\s"']*)?\b/g, replacer);
  
  // Replace bg-gradient if it involves purple/indigo
  content = content.replace(/bg-gradient-to-[a-z]+\s+from-(purple|indigo|violet)-\d+\s+to-(purple|indigo|violet)-\d+/g, 'bg-blue-600');

  // Any remaining generic purple/indigo words in classes
  content = content.replace(/text-(purple|indigo|violet)/g, 'text-blue');
  content = content.replace(/border-(purple|indigo|violet)/g, 'border-blue');
  content = content.replace(/from-(purple|indigo|violet)/g, 'from-blue');
  content = content.replace(/to-(purple|indigo|violet)/g, 'to-blue');

  // Fix Hero section gradients if they still exist from the past
  // Let's remove the aggressive bg-gradient entirely from anywhere except the hero image overlay.
  
  // Wait, user says "no bg-gradient". Let's remove bg-gradient from buttons and cards
  const gradientBtn = /bg-gradient-to-[a-z]+\s+from-[a-z]+-\d+\s+to-[a-z]+-\d+/g;
  content = content.replace(gradientBtn, (match) => {
    if (match.includes('white') || match.includes('gray') || match.includes('black')) return match;
    track(match);
    return 'bg-blue-600';
  });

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
      specificReplace(fullPath);
    }
  }
}

traverse(srcDir);

console.log("MODIFIED_FILES:", modifiedFiles);
console.log("REPLACED_CLASSES:", Array.from(replacedClasses));
