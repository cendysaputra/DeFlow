#!/usr/bin/env node
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');

// Sumber skill
const SOURCE = path.resolve(__dirname, '..', 'skills');
const VERSION = require('../package.json').version;

// Catatan file yang dipasang DeFlow di tiap folder skill
const MANIFEST = '.deflow-manifest.json';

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
    'Perintah yang sama dipakai untuk memperbarui. File yang dulu dipasang',
    'DeFlow lalu dihapus dari DeFlow ikut dihapus. File lain di folder skill dibiarkan.',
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

    if (dir === base && name === MANIFEST) {
      return;
    }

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

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

// Baca manifest; null kalau belum ada atau rusak
function readManifest(destDir) {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(destDir, MANIFEST), 'utf8'));

    return data && typeof data.files === 'object' ? data : null;
  } catch (error) {
    return null;
  }
}

function writeManifest(destDir, srcDir, files) {
  const data = { version: VERSION, files: {} };

  files.forEach((rel) => {
    data.files[rel.split(path.sep).join('/')] = sha256(path.join(srcDir, rel));
  });

  fs.writeFileSync(path.join(destDir, MANIFEST), JSON.stringify(data, null, 2) + '\n');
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

// Susun rencana untuk satu skill tanpa menulis apa pun
function planSkill(skill, srcDir, destDir) {
  const actions = [];
  const problems = [];
  const linked = linkedDirs(destDir, skill);

  // Folder skill (atau subfoldernya) yang berupa symlink tidak disentuh, karena
  // menulis atau menghapus di sana mengubah folder lain di luar folder skill.
  if (linked.length > 0) {
    linked.forEach((shown) => problems.push(shown + ' adalah symlink ke folder lain. DeFlow tidak menulis lewat symlink folder.'));
    return { actions: actions, problems: problems, destDir: destDir };
  }
  const srcFiles = listFiles(srcDir);
  const srcSet = new Set(srcFiles);

  const manifest = readManifest(destDir);
  const installed = manifest ? manifest.files : {};

  // File yang isinya beda dari yang dulu dipasang DeFlow berarti sudah diedit pengguna
  function edited(rel, dest) {
    const key = rel.split(path.sep).join('/');

    return !Object.prototype.hasOwnProperty.call(installed, key) || installed[key] !== sha256(dest);
  }

  // Pasang file: baru disalin, berbeda diperbarui, sama dilewati
  srcFiles.forEach((rel) => {
    const src = path.join(srcDir, rel);
    const dest = path.join(destDir, rel);
    const shown = path.join(skill, rel);
    const destStat = lstatOrNull(dest);
    const exists = destStat !== null;
    const isLink = exists && destStat.isSymbolicLink();

    if (exists && destStat.isDirectory()) {
      problems.push(shown + ' adalah folder, padahal DeFlow memasang file di sana.');
      return;
    }

    const blocker = fileInTheWay(destDir, rel);

    if (blocker) {
      problems.push(path.join(skill, blocker) + ' adalah file, padahal DeFlow butuh folder di sana.');
      return;
    }

    if (exists && !isLink && fs.readFileSync(dest).equals(fs.readFileSync(src))) {
      actions.push({ type: 'same', shown: shown });
      return;
    }

    actions.push({
      type: exists ? 'update' : 'add',
      src: src,
      dest: dest,
      isLink: isLink,
      shown: shown,
      backup: exists && !isLink && edited(rel, dest) ? path.join(skill, rel) : null,
    });
  });

  // File lama: hanya file yang dulu dipasang DeFlow (tercatat di manifest) yang dihapus.
  // File lain di folder skill milik pengguna dan dibiarkan.
  listFiles(destDir).forEach((rel) => {
    if (srcSet.has(rel)) {
      return;
    }

    const key = rel.split(path.sep).join('/');
    const type = Object.prototype.hasOwnProperty.call(installed, key) ? 'remove' : 'keep';

    const dest = path.join(destDir, rel);
    const isLink = fs.lstatSync(dest).isSymbolicLink();

    actions.push({
      type: type,
      dest: dest,
      shown: path.join(skill, rel),
      backup: type === 'remove' && !isLink && edited(rel, dest) ? path.join(skill, rel) : null,
    });
  });

  return { actions: actions, problems: problems, destDir: destDir, srcDir: srcDir, srcFiles: srcFiles };
}

// Folder skill dan subfoldernya yang berupa symlink
function linkedDirs(destDir, skill) {
  const stat = lstatOrNull(destDir);
  const result = [];

  if (!stat) {
    return result;
  }

  if (stat.isSymbolicLink()) {
    return [skill];
  }

  (function walk(dir) {
    fs.readdirSync(dir).sort().forEach((name) => {
      const full = path.join(dir, name);
      const entry = fs.lstatSync(full);

      if (entry.isSymbolicLink() && isDirLink(full)) {
        result.push(path.join(skill, path.relative(destDir, full)));
      } else if (entry.isDirectory()) {
        walk(full);
      }
    });
  })(destDir);

  return result;
}

function isDirLink(file) {
  try {
    return fs.statSync(file).isDirectory();
  } catch (error) {
    return false;
  }
}

// Folder induk file di dalam skill yang ternyata berupa file biasa
function fileInTheWay(destDir, rel) {
  const parts = rel.split(path.sep).slice(0, -1);
  let current = destDir;

  for (let i = 0; i < parts.length; i += 1) {
    current = path.join(current, parts[i]);
    const stat = lstatOrNull(current);

    if (stat && !stat.isDirectory()) {
      return path.relative(destDir, current);
    }
  }

  return null;
}

// Skill DeFlow versi lama
function planLegacy(target) {
  const plans = [];

  ['imj-core'].forEach((skill) => {
    const destDir = path.join(target, skill);
    const marker = path.join(destDir, 'SKILL.md');

    if (!fs.existsSync(marker) || !/^name:\s*imj-core\s*$/m.test(fs.readFileSync(marker, 'utf8'))) {
      return;
    }

    // Skill lama dipindah utuh ke backup, karena tidak ada manifest untuk membedakan
    // file DeFlow dari file pengguna.
    const actions = listFiles(destDir).map((rel) => {
      const dest = path.join(destDir, rel);
      const isLink = fs.lstatSync(dest).isSymbolicLink();

      return { type: 'remove', dest: dest, shown: path.join(skill, rel), backup: isLink ? null : path.join(skill, rel), legacy: true };
    });

    plans.push({ actions: actions, problems: [], destDir: destDir, removeDir: true });
  });

  return plans;
}

// Salin file pengguna ke folder backup sebelum ditimpa atau dihapus
function backupFile(action, backupRoot) {
  const copy = path.join(backupRoot, action.backup);

  fs.mkdirSync(path.dirname(copy), { recursive: true });
  fs.copyFileSync(action.dest, copy);
}

function applyPlan(plan, backupRoot) {
  plan.actions.forEach((action) => {
    if (action.backup) {
      backupFile(action, backupRoot);
    }

    if (action.type === 'add' || action.type === 'update') {
      fs.mkdirSync(path.dirname(action.dest), { recursive: true });

      // Symlink diganti file, supaya file tujuan link di luar folder skill tidak ditimpa
      if (action.isLink) {
        fs.unlinkSync(action.dest);
      }

      fs.copyFileSync(action.src, action.dest);
    } else if (action.type === 'remove') {
      fs.unlinkSync(action.dest);
    }
  });

  removeEmptyDirs(plan.destDir);

  if (plan.srcFiles) {
    writeManifest(plan.destDir, plan.srcDir, plan.srcFiles);
  }

  if (plan.removeDir && fs.existsSync(plan.destDir) && fs.readdirSync(plan.destDir).length === 0) {
    fs.rmdirSync(plan.destDir);
  }
}

const LABELS = { same: 'sama     ', add: 'baru     ', update: 'update   ', remove: 'hapus    ', keep: 'dibiarkan ' };

// Nama folder backup, mis. 20261221-143005
function timestamp(date) {
  const pad = (n) => String(n).padStart(2, '0');

  return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + '-' +
    pad(date.getHours()) + pad(date.getMinutes()) + pad(date.getSeconds());
}

function install(options) {
  const out = options.out;
  const target = options.target;
  const dryRun = options.dryRun;
  const source = options.source || SOURCE;
  const skills = fs.readdirSync(source).filter((name) => fs.statSync(path.join(source, name)).isDirectory()).sort();
  const stats = { same: 0, add: 0, update: 0, remove: 0, keep: 0 };
  const suffix = dryRun ? ' (dry-run)' : '';
  const backupRoot = path.join(target, '.deflow-backup', timestamp(options.now || new Date()));
  let backups = 0;

  out.log('DeFlow: memasang skill ke ' + target + suffix);
  out.log('');

  // Semua rencana disusun dulu, supaya masalah ketahuan sebelum ada file yang berubah
  const plans = skills.map((skill) => planSkill(skill, path.join(source, skill), path.join(target, skill))).concat(planLegacy(target));
  const problems = plans.reduce((all, plan) => all.concat(plan.problems), []);

  if (problems.length > 0) {
    problems.forEach((problem) => out.error('Error: ' + problem));
    out.error('Tidak ada file yang diubah. Pindahkan atau hapus item di atas, lalu jalankan lagi.');
    return null;
  }

  plans.forEach((plan) => {
    plan.actions.forEach((action) => {
      const note = action.type === 'keep' ? ' (bukan file DeFlow)' : '';

      out.log(LABELS[action.type] + action.shown + note + (action.type === 'same' || action.type === 'keep' ? '' : suffix));
      stats[action.type] += 1;

      if (action.backup) {
        out.log('backup   ' + action.shown + (action.legacy ? ' (skill imj-core lama)' : ' (sudah kamu edit)') + suffix);
        backups += 1;
      }
    });

    if (!dryRun) {
      applyPlan(plan, backupRoot);
    }
  });

  if (backups > 0) {
    out.log('');
    out.log((dryRun ? 'Salinan file akan disimpan di ' : 'Salinan file sebelum diubah disimpan di ') + backupRoot);
  }

  return { added: stats.add, updated: stats.update, same: stats.same, removed: stats.remove, kept: stats.keep };
}

function describeError(error) {
  const reasons = {
    EACCES: 'tidak punya izin menulis',
    EPERM: 'operasi tidak diizinkan',
    ENOSPC: 'disk penuh',
    EROFS: 'folder hanya bisa dibaca',
    ENOENT: 'file atau folder tidak ditemukan',
    EBUSY: 'file sedang dipakai program lain',
  };

  if (error && error.code && error.path) {
    return (reasons[error.code] || error.code) + ': ' + error.path;
  }

  return error && error.message ? error.message : String(error);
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

  let stats;

  try {
    stats = install({ out: out, target: flags.target, dryRun: flags.dryRun, source: options.source, now: options.now });
  } catch (error) {
    // Error sistem file (izin, disk penuh, dsb.) ditampilkan singkat, tanpa stack trace
    out.error('Error: ' + describeError(error));
    out.error('Install berhenti di tengah. Jalankan lagi setelah masalahnya diperbaiki; file yang sudah kamu edit ada di .deflow-backup.');
    return 1;
  }

  if (!stats) {
    return 1;
  }

  out.log('');
  out.log(
    (flags.dryRun ? 'Akan dipasang. ' : 'Selesai. ') +
    'Baru: ' + stats.added + ' file. ' +
    'Diperbarui: ' + stats.updated + ' file. ' +
    'Dihapus: ' + stats.removed + ' file. ' +
    'Sudah sama: ' + stats.same + ' file.' +
    (stats.kept ? ' Dibiarkan: ' + stats.kept + ' file milikmu.' : '')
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
