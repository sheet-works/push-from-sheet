// test-build.js - the shared script carries the MIT licence at its very top (Poe's ruling, 25 Nov 2026).
// One truth: the LICENSE file. build.py turns it into comment lines; this checks the built file, not build.py.
// Run:  node --test test-build.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const here = __dirname;
const SHARE = "SHARE - paste into the sheet's Apps Script.gs";
const licenceLines = fs.readFileSync(path.join(here, 'LICENSE'), 'utf8').replace(/\s+$/, '').split('\n');
const shared = fs.readFileSync(path.join(here, SHARE), 'utf8').split('\n');

test('the shared script starts with every line of LICENSE, in order, as comments', () => {
  licenceLines.forEach((line, i) => {
    assert.equal(shared[i].replace(/^\/\/ ?/, ''), line, 'line ' + (i + 1));
    assert.ok(shared[i].startsWith('//'), 'line ' + (i + 1) + ' must be a comment');
  });
});

test('nothing but comments comes before the code starts', () => {
  const firstCode = shared.findIndex((l) => l.trim() !== '' && !l.trim().startsWith('//'));
  assert.ok(firstCode >= licenceLines.length, 'code starts at line ' + (firstCode + 1));
});

test('the header names the holder and says as is', () => {
  const top = shared.slice(0, licenceLines.length).join('\n');
  assert.match(top, /Copyright \(c\) 2026 Jarrod \(eskimo joe\)/);
  assert.match(top, /PROVIDED "AS IS", WITHOUT WARRANTY/);
});
