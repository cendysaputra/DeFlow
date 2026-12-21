'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const { tempDir, makeSource, runInstaller } = require('./helpers');

// Junction di Windows tidak butuh hak admin, dan dibaca Node sebagai symlink
const LINK_TYPE = process.platform === 'win32' ? 'junction' : 'dir';

test('memasang semua file skill ke folder tujuan', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a', 'skill-a/docs/RULES.md': 'rules' });
  const target = path.join(root, 'target');
  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(result.code, 0);
  assert.strictEqual(fs.readFileSync(path.join(target, 'skill-a', 'SKILL.md'), 'utf8'), 'a');
  assert.strictEqual(fs.readFileSync(path.join(target, 'skill-a', 'docs', 'RULES.md'), 'utf8'), 'rules');
  assert.match(result.output, /Baru: 2 file/);
});

test('menjalankan ulang tanpa perubahan melewati file yang sama', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.match(result.output, /Sudah sama: 1 file/);
});

test('--dry-run tidak menulis file', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');
  const result = runInstaller(['--dir', target, '--dry-run'], { source: source, home: root });

  assert.strictEqual(result.code, 0);
  assert.strictEqual(fs.existsSync(target), false);
  assert.match(result.output, /Akan dipasang/);
});

test('tanpa --dir memasang ke ~/.claude/skills', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });

  runInstaller([], { source: source, home: root });

  assert.ok(fs.existsSync(path.join(root, '.claude', 'skills', 'skill-a', 'SKILL.md')));
});

test('--help menampilkan cara pakai tanpa memasang', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const result = runInstaller(['--help'], { source: source, home: root });

  assert.strictEqual(result.code, 0);
  assert.match(result.output, /Cara pakai/);
  assert.strictEqual(fs.existsSync(path.join(root, '.claude')), false);
});

test('--dir tanpa path memberi error', (t) => {
  const root = tempDir(t);
  const result = runInstaller(['--dir'], { home: root });

  assert.strictEqual(result.code, 2);
  assert.match(result.output, /--dir butuh path folder/);
});

test('skill asli di repo bisa dipasang', (t) => {
  const root = tempDir(t);
  const result = runInstaller(['--dir', path.join(root, 'skills')], { home: root });

  assert.strictEqual(result.code, 0);
  assert.ok(fs.existsSync(path.join(root, 'skills', 'imj-core-wp', 'SKILL.md')));
});

test('opsi salah ketik ditolak tanpa memasang apa pun', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');
  const result = runInstaller(['--dir', target, '--dry-ru'], { source: source, home: root });

  assert.strictEqual(result.code, 2);
  assert.match(result.output, /opsi tidak dikenal: --dry-ru \(maksudnya --dry-run\?\)/);
  assert.strictEqual(fs.existsSync(target), false);
});

test('help tidak dijalankan kalau ada opsi tidak dikenal', (t) => {
  const root = tempDir(t);
  const result = runInstaller(['--force'], { home: root });

  assert.strictEqual(result.code, 2);
  assert.match(result.output, /opsi tidak dikenal: --force/);
});

test('--dir=path dipakai sama seperti --dir path', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'lain');
  const result = runInstaller(['--dir=' + target], { source: source, home: root });

  assert.strictEqual(result.code, 0);
  assert.ok(fs.existsSync(path.join(target, 'skill-a', 'SKILL.md')));
  assert.strictEqual(fs.existsSync(path.join(root, '.claude')), false);
});

test('--dir= tanpa path memberi error', (t) => {
  const root = tempDir(t);
  const result = runInstaller(['--dir='], { home: root });

  assert.strictEqual(result.code, 2);
  assert.match(result.output, /--dir butuh path folder/);
});

test('--dir menerima ~ sebagai folder home', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });

  runInstaller(['--dir', '~/skills-lain'], { source: source, home: root });

  assert.ok(fs.existsSync(path.join(root, 'skills-lain', 'skill-a', 'SKILL.md')));
});

test('--version menampilkan versi dari package.json', (t) => {
  const root = tempDir(t);
  const pkg = require('../package.json');
  const result = runInstaller(['--version'], { home: root });

  assert.strictEqual(result.code, 0);
  assert.strictEqual(result.output, 'deflow ' + pkg.version);
});

test('folder di tempat file membatalkan install tanpa mengubah apa pun', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'baru', 'skill-a/RULES.md': 'rules' });
  const target = path.join(root, 'target');

  fs.mkdirSync(path.join(target, 'skill-a', 'RULES.md'), { recursive: true });
  fs.writeFileSync(path.join(target, 'skill-a', 'SKILL.md'), 'lama');

  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(result.code, 1);
  assert.match(result.output, /skill-a.RULES\.md adalah folder/);
  assert.match(result.output, /Tidak ada file yang diubah/);
  assert.strictEqual(fs.readFileSync(path.join(target, 'skill-a', 'SKILL.md'), 'utf8'), 'lama');
});

test('file di tempat folder membatalkan install tanpa mengubah apa pun', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/docs/A.md': 'a' });
  const target = path.join(root, 'target');

  fs.mkdirSync(path.join(target, 'skill-a'), { recursive: true });
  fs.writeFileSync(path.join(target, 'skill-a', 'docs'), 'file biasa');

  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(result.code, 1);
  assert.match(result.output, /skill-a.docs adalah file/);
  assert.strictEqual(fs.readFileSync(path.join(target, 'skill-a', 'docs'), 'utf8'), 'file biasa');
});

test('folder skill yang berupa symlink tidak ditulis atau dihapus', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'baru' });
  const target = path.join(root, 'target');
  const elsewhere = path.join(root, 'catatan-saya');

  fs.mkdirSync(elsewhere, { recursive: true });
  fs.writeFileSync(path.join(elsewhere, 'my-notes.md'), 'penting');
  fs.mkdirSync(target, { recursive: true });
  fs.symlinkSync(elsewhere, path.join(target, 'skill-a'), LINK_TYPE);

  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(result.code, 1);
  assert.match(result.output, /skill-a adalah symlink ke folder lain/);
  assert.deepStrictEqual(fs.readdirSync(elsewhere), ['my-notes.md']);
});

test('subfolder skill yang berupa symlink juga ditolak', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/docs/A.md': 'a' });
  const target = path.join(root, 'target');
  const elsewhere = path.join(root, 'lain');

  fs.mkdirSync(elsewhere, { recursive: true });
  fs.writeFileSync(path.join(elsewhere, 'B.md'), 'b');
  fs.mkdirSync(path.join(target, 'skill-a'), { recursive: true });
  fs.symlinkSync(elsewhere, path.join(target, 'skill-a', 'docs'), LINK_TYPE);

  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(result.code, 1);
  assert.match(result.output, /skill-a.docs adalah symlink/);
  assert.deepStrictEqual(fs.readdirSync(elsewhere), ['B.md']);
});

test('install mencatat file yang dipasang di manifest', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a', 'skill-a/docs/B.md': 'b' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });

  const manifest = JSON.parse(fs.readFileSync(path.join(target, 'skill-a', '.deflow-manifest.json'), 'utf8'));

  assert.deepStrictEqual(Object.keys(manifest.files).sort(), ['SKILL.md', 'docs/B.md']);
  assert.match(manifest.files['SKILL.md'], /^[0-9a-f]{64}$/);
});

test('manifest tidak dihitung sebagai file lama', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.match(result.output, /Dihapus: 0 file/);
  assert.ok(fs.existsSync(path.join(target, 'skill-a', '.deflow-manifest.json')));
});

test('file milik pengguna di folder skill tidak dihapus', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  fs.writeFileSync(path.join(target, 'skill-a', 'local-override.md'), 'catatan');

  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(fs.readFileSync(path.join(target, 'skill-a', 'local-override.md'), 'utf8'), 'catatan');
  assert.match(result.output, /dibiarkan skill-a.local-override\.md \(bukan file DeFlow\)/);
  assert.match(result.output, /Dihapus: 0 file/);
});

test('file DeFlow yang sudah dihapus dari sumber ikut dihapus', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a', 'skill-a/OLD.md': 'old' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  fs.unlinkSync(path.join(source, 'skill-a', 'OLD.md'));

  const result = runInstaller(['--dir', target], { source: source, home: root });

  assert.strictEqual(fs.existsSync(path.join(target, 'skill-a', 'OLD.md')), false);
  assert.match(result.output, /Dihapus: 1 file/);
});

test('install lama tanpa manifest tidak menghapus file yang tidak dikenal', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');

  fs.mkdirSync(path.join(target, 'skill-a'), { recursive: true });
  fs.writeFileSync(path.join(target, 'skill-a', 'SKILL.md'), 'a');
  fs.writeFileSync(path.join(target, 'skill-a', 'notes.md'), 'n');

  runInstaller(['--dir', target], { source: source, home: root });

  assert.ok(fs.existsSync(path.join(target, 'skill-a', 'notes.md')));
});

const NOW = new Date(2026, 11, 21, 14, 30, 5);
const BACKUP = path.join('.deflow-backup', '20261221-143005');

test('file DeFlow yang diedit pengguna disalin ke backup sebelum ditimpa', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/RULES.md': 'versi 1' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  fs.writeFileSync(path.join(target, 'skill-a', 'RULES.md'), 'aturan saya');
  fs.writeFileSync(path.join(source, 'skill-a', 'RULES.md'), 'versi 2');

  const result = runInstaller(['--dir', target], { source: source, home: root, now: NOW });

  assert.strictEqual(fs.readFileSync(path.join(target, 'skill-a', 'RULES.md'), 'utf8'), 'versi 2');
  assert.strictEqual(fs.readFileSync(path.join(target, BACKUP, 'skill-a', 'RULES.md'), 'utf8'), 'aturan saya');
  assert.match(result.output, /backup   skill-a.RULES\.md \(sudah kamu edit\)/);
});

test('file yang tidak diedit diperbarui tanpa backup', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/RULES.md': 'versi 1' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  fs.writeFileSync(path.join(source, 'skill-a', 'RULES.md'), 'versi 2');
  runInstaller(['--dir', target], { source: source, home: root, now: NOW });

  assert.strictEqual(fs.existsSync(path.join(target, '.deflow-backup')), false);
});

test('file DeFlow lama yang diedit disalin ke backup sebelum dihapus', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a', 'skill-a/OLD.md': 'old' });
  const target = path.join(root, 'target');

  runInstaller(['--dir', target], { source: source, home: root });
  fs.writeFileSync(path.join(target, 'skill-a', 'OLD.md'), 'old + catatan');
  fs.unlinkSync(path.join(source, 'skill-a', 'OLD.md'));
  runInstaller(['--dir', target], { source: source, home: root, now: NOW });

  assert.strictEqual(fs.existsSync(path.join(target, 'skill-a', 'OLD.md')), false);
  assert.strictEqual(fs.readFileSync(path.join(target, BACKUP, 'skill-a', 'OLD.md'), 'utf8'), 'old + catatan');
});

test('install lama tanpa manifest: file yang beda disalin ke backup', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'baru' });
  const target = path.join(root, 'target');

  fs.mkdirSync(path.join(target, 'skill-a'), { recursive: true });
  fs.writeFileSync(path.join(target, 'skill-a', 'SKILL.md'), 'lama');
  runInstaller(['--dir', target], { source: source, home: root, now: NOW });

  assert.strictEqual(fs.readFileSync(path.join(target, BACKUP, 'skill-a', 'SKILL.md'), 'utf8'), 'lama');
});

test('--dry-run tidak membuat backup', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'baru' });
  const target = path.join(root, 'target');

  fs.mkdirSync(path.join(target, 'skill-a'), { recursive: true });
  fs.writeFileSync(path.join(target, 'skill-a', 'SKILL.md'), 'lama');

  const result = runInstaller(['--dir', target, '--dry-run'], { source: source, home: root, now: NOW });

  assert.strictEqual(fs.existsSync(path.join(target, '.deflow-backup')), false);
  assert.match(result.output, /akan disimpan di/);
});

test('skill imj-core lama dipindah ke backup, bukan dihapus begitu saja', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');
  const legacy = path.join(target, 'imj-core');

  fs.mkdirSync(legacy, { recursive: true });
  fs.writeFileSync(path.join(legacy, 'SKILL.md'), '---\nname: imj-core\n---\n');
  fs.writeFileSync(path.join(legacy, 'catatan.md'), 'catatan pengguna');

  runInstaller(['--dir', target], { source: source, home: root, now: NOW });

  assert.strictEqual(fs.existsSync(legacy), false);
  assert.strictEqual(fs.readFileSync(path.join(target, BACKUP, 'imj-core', 'catatan.md'), 'utf8'), 'catatan pengguna');
});

test('folder imj-core yang bukan skill DeFlow tidak disentuh', (t) => {
  const root = tempDir(t);
  const source = makeSource(root, { 'skill-a/SKILL.md': 'a' });
  const target = path.join(root, 'target');
  const other = path.join(target, 'imj-core');

  fs.mkdirSync(other, { recursive: true });
  fs.writeFileSync(path.join(other, 'SKILL.md'), '---\nname: skill-lain\n---\n');
  runInstaller(['--dir', target], { source: source, home: root, now: NOW });

  assert.ok(fs.existsSync(path.join(other, 'SKILL.md')));
});

test('error sistem file ditampilkan singkat dengan exit code 1', (t) => {
  const root = tempDir(t);
  const result = runInstaller(['--dir', path.join(root, 'target')], { source: path.join(root, 'tidak-ada'), home: root });

  assert.strictEqual(result.code, 1);
  assert.match(result.output, /Error: file atau folder tidak ditemukan: /);
  assert.doesNotMatch(result.output, /at Object\./);
});
