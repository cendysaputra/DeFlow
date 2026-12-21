#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

// Sumber skill
const SOURCE = path.resolve(__dirname, '..', 'skills');
const VERSION = require('../package.json').version;

function defaultTarget(home) {
  return path.join(home, '.claude', 'skills');
}

// Label DeFlow
const GLYPHS = {
  D: ['██████╗ ', '██╔══██╗', '██║  ██║', '██║  ██║', '██████╔╝', '╚═════╝ '],
  E: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '███████╗', '╚══════╝'],
  F: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '██║     ', '╚═╝     '],
  L: ['██╗     ', '██║     ', '██║     ', '██║     ', '███████╗', '╚══════╝'],
  O: [' ██████╗ ', '██╔═══██╗', '██║   ██║', '██║   ██║', '╚██████╔╝', ' ╚═════╝ '],
  W: ['██╗    ██╗', '██║    ██║', '██║ █╗ ██║', '██║███╗██║', '╚███╔███╔╝', ' ╚══╝╚══╝ '],
};

function printBanner(out, columns) {
  const word = 'DEFLOW'.split('');

  out.log('');

  // Terminal sempit
  if (columns && columns < 60) {
    out.log('DeFlow');
    out.log('');
    return;
  }

  for (let row = 0; row < 6; row += 1) {
    const line = word.map((letter) => GLYPHS[letter][row]).join('');

    out.log(line.replace(/\s+$/, ''));
  }

  out.log('');
}

function printHelp(out, target) {
  out.log([
    'Cara pakai:',
    '  npx github:cendysaputra/deflow [opsi]',
    '',
    'Skill DeFlow dipasang ke ' + target + ', bukan ke project.',
    'Setelah terpasang, panggil /imj-core-wp atau /imj-core-laravel dari root project.',
    '',
    'Perintah yang sama dipakai untuk memperbarui. File yang sudah dihapus',
    'dari DeFlow ikut dihapus dari folder skill yang terpasang.',
    '',
    'Opsi:',
    '  --dir <path>    Pasang ke folder skill lain (juga --dir=<path>)',
    '  --dry-run       Tampilkan yang akan dipasang tanpa menulis file',
    '  -v, --version   Tampilkan versi DeFlow',
    '  -h, --help      Tampilkan cara pakai',
  ].join('\n'));
}

// Baca argumen. Opsi yang tidak dikenal ditolak, supaya salah ketik seperti
// --dry-ru tidak diam-diam menjalankan install sungguhan.
const KNOWN_FLAGS = ['--dry-run', '--help', '-h', '--version', '-v', '--dir'];

function parseArgs(args, home) {
  const flags = {
    dryRun: false,
    help: false,
    version: false,
    target: defaultTarget(home),
    positional: [],
    error: null,
  };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];

    if (arg === '--dry-run') {
      flags.dryRun = true;
    } else if (arg === '--help' || arg === '-h') {
      flags.help = true;
    } else if (arg === '--version' || arg === '-v') {
      flags.version = true;
    } else if (arg === '--dir' || arg.startsWith('--dir=')) {
      const inline = arg.startsWith('--dir=');
      const value = inline ? arg.slice('--dir='.length) : args[i + 1];

      if (!value || (!inline && value.startsWith('-'))) {
        flags.error = '--dir butuh path folder.';
        return flags;
      }

      flags.target = path.resolve(value.replace(/^~(?=$|[\\/])/, home));

      if (!inline) {
        i += 1;
      }
    } else if (arg.startsWith('-')) {
      flags.error = 'opsi tidak dikenal: ' + arg + suggest(arg) + ' Lihat --help.';
      return flags;
    } else {
      flags.positional.push(arg);
    }
  }

  return flags;
}

// Saran opsi terdekat untuk salah ketik
function suggest(arg) {
  const name = arg.split('=')[0];
  const close = KNOWN_FLAGS.find((flag) => flag.startsWith(name) || name.startsWith(flag));

  return close ? ' (maksudnya ' + close + '?)' : '';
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

    // Symlink dihitung sebagai file, tidak diikuti, supaya isi di luar folder skill tidak tersentuh
    if (fs.lstatSync(full).isDirectory()) {
      listFiles(full, base).forEach((file) => result.push(file));
    } else {
      result.push(path.relative(base, full));
    }
  });

  return result;
}

// Info file tanpa mengikuti symlink, null kalau tidak ada
function lstatOrNull(file) {
  try {
    return fs.lstatSync(file);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
      return null;
    }

    throw error;
  }
}

// Hapus folder kosong setelah file lama dihapus
function removeEmptyDirs(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }

  fs.readdirSync(dir).forEach((name) => {
    const full = path.join(dir, name);

    if (fs.lstatSync(full).isDirectory()) {
      removeEmptyDirs(full);

      if (fs.readdirSync(full).length === 0) {
        fs.rmdirSync(full);
      }
    }
  });
}

function install(options) {
  const out = options.out;
  const target = options.target;
  const dryRun = options.dryRun;
  const source = options.source || SOURCE;
  const skills = fs.readdirSync(source).filter((name) => fs.statSync(path.join(source, name)).isDirectory()).sort();
  const stats = { added: 0, updated: 0, same: 0, removed: 0 };
  const suffix = dryRun ? ' (dry-run)' : '';

  out.log('DeFlow: memasang skill ke ' + target + suffix);
  out.log('');

  skills.forEach((skill) => {
    const srcDir = path.join(source, skill);
    const destDir = path.join(target, skill);
    const srcFiles = listFiles(srcDir);
    const srcSet = new Set(srcFiles);

    // Pasang file: baru disalin, berbeda diperbarui, sama dilewati
    srcFiles.forEach((rel) => {
      const src = path.join(srcDir, rel);
      const dest = path.join(destDir, rel);
      const shown = path.join(skill, rel);
      const destStat = lstatOrNull(dest);
      const exists = destStat !== null;
      const isLink = exists && destStat.isSymbolicLink();

      if (exists && !isLink && fs.readFileSync(dest).equals(fs.readFileSync(src))) {
        out.log('sama     ' + shown);
        stats.same += 1;
        return;
      }

      if (!dryRun) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });

        // Symlink diganti file, supaya file tujuan link di luar folder skill tidak ditimpa
        if (isLink) {
          fs.unlinkSync(dest);
        }

        fs.copyFileSync(src, dest);
      }

      out.log((exists ? 'update   ' : 'baru     ') + shown + suffix);
      stats[exists ? 'updated' : 'added'] += 1;
    });

    // File lama yang sudah tidak ada di DeFlow
    listFiles(destDir).forEach((rel) => {
      if (srcSet.has(rel)) {
        return;
      }

      if (!dryRun) {
        fs.unlinkSync(path.join(destDir, rel));
      }

      out.log('hapus    ' + path.join(skill, rel) + suffix);
      stats.removed += 1;
    });

    if (!dryRun) {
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
      if (!dryRun) {
        fs.unlinkSync(path.join(destDir, rel));
      }

      out.log('hapus    ' + path.join(skill, rel) + suffix);
      stats.removed += 1;
    });

    if (!dryRun) {
      removeEmptyDirs(destDir);

      if (fs.readdirSync(destDir).length === 0) {
        fs.rmdirSync(destDir);
      }
    }
  });

  return stats;
}

// Jalankan installer; mengembalikan exit code
function run(args, options) {
  options = options || {};
  const out = options.out || console;
  const home = options.home || os.homedir();
  const flags = parseArgs(args, home);

  if (flags.version && !flags.error) {
    out.log('deflow ' + VERSION);
    return 0;
  }

  printBanner(out, options.columns);

  if (flags.help) {
    printHelp(out, defaultTarget(home));
    return 0;
  }

  if (flags.error) {
    out.error('Error: ' + flags.error);
    return 2;
  }

  if (flags.positional.length > 0) {
    out.warn('info     mode "' + flags.positional[0] + '" tidak dipakai lagi. Semua skill DeFlow dipasang sekaligus.');
    out.warn('');
  }

  const stats = install({ out: out, target: flags.target, dryRun: flags.dryRun, source: options.source });

  out.log('');
  out.log(
    (flags.dryRun ? 'Akan dipasang. ' : 'Selesai. ') +
    'Baru: ' + stats.added + ' file. ' +
    'Diperbarui: ' + stats.updated + ' file. ' +
    'Dihapus: ' + stats.removed + ' file. ' +
    'Sudah sama: ' + stats.same + ' file.'
  );

  if (!flags.dryRun) {
    out.log('Panggil /imj-core-wp atau /imj-core-laravel dari root project untuk mulai.');
  }

  return 0;
}

module.exports = { run, parseArgs, listFiles };

if (require.main === module) {
  process.exitCode = run(process.argv.slice(2), { columns: process.stdout.columns });
}
