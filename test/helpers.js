'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { run } = require('../bin/deflow.js');

// Folder sementara yang dihapus setelah tes selesai
function tempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'deflow-test-'));

  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  return dir;
}

// Sumber skill kecil, supaya tes tidak bergantung pada isi skills/ yang asli
function makeSource(root, files) {
  const source = path.join(root, 'source');

  Object.keys(files).forEach((rel) => {
    const file = path.join(source, rel);

    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, files[rel]);
  });

  return source;
}

// Jalankan installer dan kumpulkan outputnya
function runInstaller(args, options) {
  const lines = [];
  const out = {
    log: (line) => lines.push(String(line)),
    warn: (line) => lines.push(String(line)),
    error: (line) => lines.push(String(line)),
  };
  const code = run(args, Object.assign({ out: out, columns: 40 }, options));

  return { code: code, output: lines.join('\n') };
}

module.exports = { tempDir, makeSource, runInstaller };
