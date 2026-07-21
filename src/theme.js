'use strict';

function hash(s) { return [...s].reduce((a, c) => ((a * 31 + c.charCodeAt(0)) >>> 0), 7); }
const palettes = [
  { bg:'F4F1EA', ink:'17211B', accent:'E85D3F', soft:'D9E7DF', dark:'10271E' },
  { bg:'F5F0E8', ink:'1E2430', accent:'2F6BFF', soft:'DCE6FF', dark:'111827' },
  { bg:'F7F2E7', ink:'30251F', accent:'C57B32', soft:'EADCC8', dark:'241811' },
  { bg:'F2F0F7', ink:'231C35', accent:'7755C8', soft:'E4DCF5', dark:'191327' }
];
function theme(topic, mode) {
  const p = palettes[hash(topic) % palettes.length];
  return { ...p, mode, font: 'Aptos', cjk: 'PingFang SC', margin: 0.72, radius: 0.12 };
}
module.exports = { theme };
