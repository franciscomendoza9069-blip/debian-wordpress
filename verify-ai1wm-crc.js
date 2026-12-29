const fs = require('fs');

const file = process.argv[2];
const HEADER_SIZE = 4377;

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32Hex(data) {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc = crcTable[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0');
}

const all = fs.readFileSync(file);
const eof = all.subarray(all.length - HEADER_SIZE);
const declaredSize = Number.parseInt(eof.subarray(255, 269).toString('ascii').replace(/\0/g, '').trim(), 10);
const declaredCrc = eof.subarray(4369, 4377).toString('ascii');
const body = all.subarray(0, all.length - HEADER_SIZE);
const actualCrc = crc32Hex(body);

let offset = 0;
let entries = 0;
const fileCrcErrors = [];
while (offset + HEADER_SIZE <= body.length) {
  const h = body.subarray(offset, offset + HEADER_SIZE);
  const name = h.subarray(0, 255).toString('utf8').replace(/\0.*$/, '');
  const size = Number.parseInt(h.subarray(255, 269).toString('ascii').replace(/\0/g, '').trim() || '0', 10);
  const dir = h.subarray(281, 4369).toString('utf8').replace(/\0.*$/, '');
  const declaredFileCrc = h.subarray(4369, 4377).toString('ascii');
  const full = dir && dir !== '.' ? `${dir}/${name}` : name;
  const data = body.subarray(offset + HEADER_SIZE, offset + HEADER_SIZE + size);
  const actualFileCrc = crc32Hex(data);
  if (declaredFileCrc !== actualFileCrc) fileCrcErrors.push({ full, declaredFileCrc, actualFileCrc });
  offset += HEADER_SIZE + size;
  entries++;
}

console.log(JSON.stringify({
  file,
  entries,
  declaredSize,
  actualSize: body.length,
  declaredCrc,
  actualCrc,
  archiveCrcOk: declaredSize === body.length && declaredCrc === actualCrc,
  fileCrcErrors
}, null, 2));
