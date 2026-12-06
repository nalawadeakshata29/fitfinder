import { CM_PER_IN, SIZE_ORDER } from './constants.js';

export const round1 = (n) => Math.round(n * 10) / 10;

export function convertField(value, from, to) {
  if (value === '' || from === to) return value;
  const n = Number(value);
  if (Number.isNaN(n)) return value;
  return String(round1(from === 'cm' ? n / CM_PER_IN : n * CM_PER_IN));
}

const toCm = (value, unit) => (unit === 'in' ? value * CM_PER_IN : value);

// The API always receives centimetres
export function buildBody(form) {
  const body = { bust: round1(toCm(Number(form.bust), form.unit)), fit: form.fit };
  if (form.waist !== '') body.waist = round1(toCm(Number(form.waist), form.unit));
  if (form.hips !== '') body.hips = round1(toCm(Number(form.hips), form.unit));
  return body;
}

export function sizeRank(size) {
  const i = SIZE_ORDER.indexOf(size);
  return i === -1 ? 99 : i;
}

export function summarise(results) {
  const counts = {};
  for (const r of results) counts[r.size] = (counts[r.size] || 0) + 1;
  const entries = Object.entries(counts).sort((a, b) => sizeRank(a[0]) - sizeRank(b[0]));
  const top = Object.entries(counts).sort(
    (a, b) => b[1] - a[1] || sizeRank(a[0]) - sizeRank(b[0])
  )[0];
  return { entries, top: { size: top[0], count: top[1] }, total: results.length };
}

export function brandColor(name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${h} 50% 42%)`;
}

export function initials(name) {
  const words = name.replace(/[^A-Za-z ]/g, '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();
}