#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

// Sumber dan tujuan
const ROOT = path.resolve(__dirname, '..');
const TARGET = process.cwd();

// Mode instalasi
// flat: isi folder disalin langsung ke root project
// folder: folder disalin utuh dengan namanya
const MODES = {
  wp: {
    label: 'wordpress',
    sources: [
      { dir: 'wordpress', layout: 'flat', stack: true },
      { dir: 'runcloud', layout: 'flat' },
    ],
  },
  laravel: {
    label: 'laravel',
    sources: [
      { dir: 'laravel', layout: 'flat', stack: true },
      { dir: 'runcloud', layout: 'flat' },
    ],
  },
  skills: {
    label: 'skills',
    sources: [
      { dir: 'skills', layout: 'folder' },
    ],
  },
  all: {
    label: 'wordpress dan laravel',
    sources: [
      { dir: 'wordpress', layout: 'folder', stack: true },
      { dir: 'laravel', layout: 'folder', stack: true },
      { dir: 'runcloud', layout: 'flat' },
    ],
  },
};

const ALIASES = { wordpress: 'wp' };

function printHelp() {
  console.log([
    'Cara pakai:',
    '  npx github:cendysaputra/deflow [mode] [opsi]',
    '',
    'Mode:',
    '  (tanpa mode)    wordpress/ dan laravel/ sebagai folder, isi runcloud/ ke root project',
    '  wp, wordpress   Isi wordpress/ dan runcloud/ disalin ke root project',
    '  laravel         Isi laravel/ dan runcloud/ disalin ke root project',
    '  skills          Folder skills/ disalin ke root project',
    '',
    'File yang sudah ada di project diperbarui ke versi terbaru.',
    'File yang isinya sudah sama tidak ditulis ulang.',
    '',
    'Opsi:',
    '  --dry-run       Tampilkan yang akan dipasang tanpa menulis file',
    '  -h, --help      Tampilkan cara pakai',
  ].join('\n'));
}

// Baca argumen
const args = process.argv.slice(2);
// --force dan -f masih diterima supaya perintah lama tidak error,
// tapi tidak berpengaruh karena file yang ada selalu diperbarui.
const flags = {
  dryRun: args.includes('--dry-run'),
  help: args.includes('--help') || args.includes('-h'),
};
const positional = args.filter((arg) => !arg.startsWith('-'));

if (flags.help) {
  printHelp();
  process.exit(0);
}

// Tanpa mode berarti semua stack
const modeArg = positional.length === 0 ? 'all' : positional[0].toLowerCase();
const mode = MODES[ALIASES[modeArg] || modeArg];

if (!mode) {
  console.error('Error: mode "' + positional[0] + '" tidak dikenal. Pakai "wp", "laravel", "skills", atau tanpa mode.');
  console.error('');
  printHelp();
  process.exit(1);
}

// Daftar file sumber dalam satu folder
function listFiles(dir) {
  const result = [];

  fs.readdirSync(dir).sort().forEach((name) => {
    const full = path.join(dir, name);

    if (fs.statSync(full).isDirectory()) {
      listFiles(full).forEach((file) => result.push(file));
    } else {
      result.push(full);
    }
  });

  return result;
}

// Petakan tujuan ke sumber
const plan = new Map();

mode.sources.forEach((source) => {
  const srcDir = path.join(ROOT, source.dir);

  if (!fs.existsSync(srcDir)) {
    console.warn('warning  ' + source.dir + '/ tidak ditemukan di sumber, dilewati');
    return;
  }

  listFiles(srcDir).forEach((file) => {
    const rel = path.relative(srcDir, file);
    const destRel = source.layout === 'flat' ? rel : path.join(source.dir, rel);
    const key = destRel.toLowerCase();
    const existing = plan.get(key);

    if (existing) {
      const keep = existing.stack || !source.stack ? existing : { src: file, destRel: destRel, stack: source.stack };
      const drop = keep === existing ? file : existing.src;

      console.warn('conflict ' + destRel + ': dipakai ' + path.relative(ROOT, keep.src) + ', dilewati ' + path.relative(ROOT, drop));
      plan.set(key, keep);
      return;
    }

    plan.set(key, { src: file, destRel: destRel, stack: Boolean(source.stack) });
  });
});

// Pasang file: baru disalin, berbeda diperbarui, sama dilewati
const stats = { added: 0, updated: 0, same: 0 };
const suffix = flags.dryRun ? ' (dry-run)' : '';

console.log('DeFlow: memasang ' + mode.label + ' ke ' + TARGET + suffix);
console.log('');

Array.from(plan.values())
  .sort((a, b) => a.destRel.localeCompare(b.destRel))
  .forEach((item) => {
    const dest = path.join(TARGET, item.destRel);
    const exists = fs.existsSync(dest);

    if (exists && fs.readFileSync(dest).equals(fs.readFileSync(item.src))) {
      console.log('sama     ' + item.destRel);
      stats.same += 1;
      return;
    }

    if (!flags.dryRun) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(item.src, dest);
    }

    console.log((exists ? 'update   ' : 'baru     ') + item.destRel + suffix);
    stats[exists ? 'updated' : 'added'] += 1;
  });

console.log('');
console.log(
  (flags.dryRun ? 'Akan dipasang. ' : 'Selesai. ') +
  'Baru: ' + stats.added + ' file. ' +
  'Diperbarui: ' + stats.updated + ' file. ' +
  'Sudah sama: ' + stats.same + ' file.'
);
