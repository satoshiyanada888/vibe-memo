#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const memoDir = path.join(__dirname, 'memos');
const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
const filePath = path.join(memoDir, `${today}.txt`);

const text = process.argv.slice(2).join(' ') || '';

if (!text) {
  console.error('使い方: node memo.js <メモの内容>');
  process.exit(1);
}

if (!fs.existsSync(memoDir)) {
  fs.mkdirSync(memoDir, { recursive: true });
}

const line = `[${new Date().toISOString()}] ${text}\n`;
fs.appendFileSync(filePath, line);

console.log(`追記しました: ${filePath}`);
