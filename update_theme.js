const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const replacements = [
  { from: /bg-slate-50/g, to: 'bg-brand-dark' },
  { from: /bg-white/g, to: 'bg-brand-surface' },
  { from: /text-slate-900/g, to: 'text-white' },
  { from: /text-slate-800/g, to: 'text-slate-100' },
  { from: /text-slate-600/g, to: 'text-slate-300' },
  { from: /text-slate-500/g, to: 'text-slate-400' },
  { from: /text-brand-600/g, to: 'text-brand-cyan' },
  { from: /text-brand-500/g, to: 'text-brand-cyan' },
  { from: /text-brand-700/g, to: 'text-brand-cyan' },
  { from: /bg-brand-50/g, to: 'bg-brand-cyan/10' },
  { from: /bg-brand-100/g, to: 'bg-brand-cyan/20' },
  { from: /border-slate-200/g, to: 'border-brand-border' },
  { from: /border-slate-100/g, to: 'border-brand-border/50' },
  { from: /bg-slate-200/g, to: 'bg-brand-border' },
  { from: /bg-slate-100/g, to: 'bg-brand-surface' },
  { from: /bg-slate-800/g, to: 'bg-brand-surface' },
  { from: /text-emerald-600/g, to: 'text-brand-pink' },
  { from: /bg-emerald-100/g, to: 'bg-brand-pink/20' },
  { from: /bg-emerald-500/g, to: 'bg-brand-pink' },
  { from: /text-emerald-500/g, to: 'text-brand-pink' },
];

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      for (const rule of replacements) {
        if (rule.from.test(content)) {
          content = content.replace(rule.from, rule.to);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated:', fullPath);
      }
    }
  }
}

walk(srcDir);
console.log('Done replacing colors for dark neon theme.');
