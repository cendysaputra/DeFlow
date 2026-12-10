#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

// Sumber skill
const SOURCE = path.resolve(__dirname, '..', 'skills');
const DEFAULT_TARGET = path.join(os.homedir(), '.claude', 'skills');

// Label Imajiner
const GLYPHS = {
  I: ['8888888', '  888  ', '  888  ', '  888  ', '  888  ', '  888  ', '  888  ', '8888888'],
  M: ['888b     d888', '8888b   d8888', '88888b.d88888', '888Y88888P888', '888 Y888P 888', '888  Y8P  888', '888   "   888', '888       888'],
  A: ['       d8888', '      d88888', '     d88P888', '    d88P 888', '   d88P  888', '  d88P   888', ' d8888888888', 'd88P     888'],
  J: ['   8888888', '      "88b', '       888', '       888', '       888', '       888', 'Y88b  d88P', ' "Y8888P" '],
  N: ['888b    888', '8888b   888', '88888b  888', '888Y88b 888', '888 Y88b888', '888  Y88888', '888   Y8888', '888    Y888'],
  E: ['8888888888', '888       ', '888       ', '8888888   ', '888       ', '888       ', '888       ', '8888888888'],
  R: ['8888888b. ', '888   Y88b', '888    888', '888   d88P', '8888888P" ', '888 T88b  ', '888  T88b ', '888   T88b'],
};

function printBanner() {
  const color = process.stdout.isTTY && !process.env.NO_COLOR;
  const word = 'IMAJINER'.split('');

  console.log('');

  // Terminal sempit
  if (process.stdout.columns && process.stdout.columns < 96) {
    console.log('IMAJINER');
    console.log('');
    return;
  }

  for (let row = 0; row < 8; row += 1) {
    const line = word.map((letter) => {
      const part = GLYPHS[letter][row];

      return color && letter === 'A' ? '\x1b[36m' + part + '\x1b[0m' : part;
    }).join('  ');

    console.log(color ? line : line.replace(/\s+$/, ''));
  }

  console.log('');
}

function printHelp() {
  console.log([
    'Cara pakai:',
    '  npx github:cendysaputra/deflow [opsi]',
    '',
    'Skill DeFlow dipasang ke ' + DEFAULT_TARGET + ', bukan ke project.',
    'Setelah terpasang, panggil /imj-core-wp atau /imj-core-laravel dari root project.',
    '',
    'Perintah yang sama dipakai untuk memperbarui. File yang sudah dihapus',
    'dari DeFlow ikut dihapus dari folder skill yang terpasang.',
    '',
    'Opsi:',
    '  --dir <path>    Pasang ke folder skill lain',
    '  --dry-run       Tampilkan yang akan dipasang tanpa menulis file',
    '  -h, --help      Tampilkan cara pakai',
  ].join('\n'));
}

// Baca argumen
const args = process.argv.slice(2);
const flags = {
  dryRun: args.includes('--dry-run'),
  help: args.includes('--help') || args.includes('-h'),
};

printBanner();

if (flags.help) {
  printHelp();
  process.exit(0);
}

const dirIndex = args.indexOf('--dir');
let target = DEFAULT_TARGET;

if (dirIndex !== -1) {
  const value = args[dirIndex + 1];

  if (!value || value.startsWith('-')) {
    console.error('Error: --dir butuh path folder.');
    process.exit(1);
  }

  target = path.resolve(value.replace(/^~(?=$|[\\/])/, os.homedir()));
}

const positional = args.filter((arg, i) => !arg.startsWith('-') && i !== dirIndex + 1);

if (positional.length > 0) {
  console.warn('info     mode "' + positional[0] + '" tidak dipakai lagi. Semua skill DeFlow dipasang sekaligus.');
  console.warn('');
}

// Daftar file dalam satu folder, relatif ke folder itu
function listFiles(dir, base) {
  const result = [];
  base = base || dir;

  if (!fs.existsSync(dir)) {
    return result;
  }

  fs.readdirSync(dir).sort().forEach((name) => {
    const full = path.join(dir, name);

    if (fs.statSync(full).isDirectory()) {
      listFiles(full, base).forEach((file) => result.push(file));
    } else {
      result.push(path.relative(base, full));
    }
  });

  return result;
}

// Hapus folder kosong setelah file lama dihapus
function removeEmptyDirs(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }

  fs.readdirSync(dir).forEach((name) => {
    const full = path.join(dir, name);

    if (fs.statSync(full).isDirectory()) {
      removeEmptyDirs(full);

      if (fs.readdirSync(full).length === 0) {
        fs.rmdirSync(full);
      }
    }
  });
}

const skills = fs.readdirSync(SOURCE).filter((name) => fs.statSync(path.join(SOURCE, name)).isDirectory()).sort();
const stats = { added: 0, updated: 0, same: 0, removed: 0 };
const suffix = flags.dryRun ? ' (dry-run)' : '';

console.log('DeFlow: memasang skill ke ' + target + suffix);
console.log('');

skills.forEach((skill) => {
  const srcDir = path.join(SOURCE, skill);
  const destDir = path.join(target, skill);
  const srcFiles = listFiles(srcDir);
  const srcSet = new Set(srcFiles);

  // Pasang file: baru disalin, berbeda diperbarui, sama dilewati
  srcFiles.forEach((rel) => {
    const src = path.join(srcDir, rel);
    const dest = path.join(destDir, rel);
    const shown = path.join(skill, rel);
    const exists = fs.existsSync(dest);

    if (exists && fs.readFileSync(dest).equals(fs.readFileSync(src))) {
      console.log('sama     ' + shown);
      stats.same += 1;
      return;
    }

    if (!flags.dryRun) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
    }

    console.log((exists ? 'update   ' : 'baru     ') + shown + suffix);
    stats[exists ? 'updated' : 'added'] += 1;
  });

  // File lama yang sudah tidak ada di DeFlow
  listFiles(destDir).forEach((rel) => {
    if (srcSet.has(rel)) {
      return;
    }

    if (!flags.dryRun) {
      fs.unlinkSync(path.join(destDir, rel));
    }

    console.log('hapus    ' + path.join(skill, rel) + suffix);
    stats.removed += 1;
  });

  if (!flags.dryRun) {
    removeEmptyDirs(destDir);
  }
});

// Skill DeFlow versi lama
['imj-core'].forEach((skill) => {
  const destDir = path.join(target, skill);
  const marker = path.join(destDir, 'SKILL.md');

  if (!fs.existsSync(marker) || !/^name:\s*imj-core\s*$/m.test(fs.readFileSync(marker, 'utf8'))) {
    return;
  }

  listFiles(destDir).forEach((rel) => {
    if (!flags.dryRun) {
      fs.unlinkSync(path.join(destDir, rel));
    }

    console.log('hapus    ' + path.join(skill, rel) + suffix);
    stats.removed += 1;
  });

  if (!flags.dryRun) {
    removeEmptyDirs(destDir);

    if (fs.readdirSync(destDir).length === 0) {
      fs.rmdirSync(destDir);
    }
  }
});

console.log('');
console.log(
  (flags.dryRun ? 'Akan dipasang. ' : 'Selesai. ') +
  'Baru: ' + stats.added + ' file. ' +
  'Diperbarui: ' + stats.updated + ' file. ' +
  'Dihapus: ' + stats.removed + ' file. ' +
  'Sudah sama: ' + stats.same + ' file.'
);

if (!flags.dryRun) {
  console.log('Panggil /imj-core-wp atau /imj-core-laravel dari root project untuk mulai.');
}
