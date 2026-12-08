#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

// Sumber dan tujuan
const ROOT = path.resolve(__dirname, '..');
const TARGET = process.cwd();

const STACKS = {
  wp: 'wordpress',
  wordpress: 'wordpress',
  laravel: 'laravel',
};

const SHARED = ['runcloud', 'skills', 'AGENT.md'];

function printHelp() {
  console.log([
    'Cara pakai:',
    '  npx github:cendysaputra/deflow <stack> [opsi]',
    '',
    'Stack:',
    '  wp, wordpress   Salin folder wordpress/',
    '  laravel         Salin folder laravel/',
    '',
    'Selalu ikut disalin: runcloud/, skills/, AGENT.md',
    '',
    'Opsi:',
    '  -f, --force     Timpa file yang sudah ada',
    '  --dry-run       Tampilkan yang akan disalin tanpa menulis file',
    '  -h, --help      Tampilkan cara pakai',
  ].join('\n'));
}

// Baca argumen
const args = process.argv.slice(2);
const flags = {
  force: args.includes('--force') || args.includes('-f'),
  dryRun: args.includes('--dry-run'),
  help: args.includes('--help') || args.includes('-h'),
};
const positional = args.filter((arg) => !arg.startsWith('-'));

if (flags.help || positional.length === 0) {
  printHelp();
  process.exit(0);
}

const stackArg = positional[0].toLowerCase();
const stackDir = STACKS[stackArg];

if (!stackDir) {
  console.error('Error: stack "' + positional[0] + '" tidak dikenal. Pakai "wp" atau "laravel".');
  console.error('');
  printHelp();
  process.exit(1);
}

const stats = { copied: 0, skipped: 0 };

// Salin satu file
function copyFile(src, dest) {
  const rel = path.relative(TARGET, dest);

  if (fs.existsSync(dest) && !flags.force) {
    console.log('skip     ' + rel);
    stats.skipped += 1;
    return;
  }

  if (flags.dryRun) {
    console.log('copy     ' + rel + ' (dry-run)');
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    console.log('copy     ' + rel);
  }

  stats.copied += 1;
}

// Salin rekursif
function copyItem(src, dest) {
  const stat = fs.statSync(src);

  if (stat.isDirectory()) {
    fs.readdirSync(src).sort().forEach((name) => {
      copyItem(path.join(src, name), path.join(dest, name));
    });
    return;
  }

  copyFile(src, dest);
}

const items = [stackDir].concat(SHARED);

console.log('DeFlow: memasang stack ' + stackDir + ' ke ' + TARGET + (flags.dryRun ? ' (dry-run)' : ''));
console.log('');

items.forEach((item) => {
  const src = path.join(ROOT, item);

  if (!fs.existsSync(src)) {
    console.warn('warning  ' + item + ' tidak ditemukan di sumber, dilewati');
    return;
  }

  copyItem(src, path.join(TARGET, item));
});

console.log('');
console.log(
  (flags.dryRun ? 'Akan disalin: ' : 'Disalin: ') + stats.copied + ' file. ' +
  'Dilewati: ' + stats.skipped + ' file.'
);
