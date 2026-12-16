import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LIMITS, references, sizeReport } from './check-assets.mjs';

const CDN = 'https://cdn.jsdelivr.net/gh/bricekevin/sm-listing-img@main';

test('finds CDN and Pages URLs, splits CSV image lists, skips base URLs', () => {
  const text = `"${CDN}/a/1.jpg, ${CDN}/a/2.jpg"\thttps://bricekevin.github.io/sm-listing-img/b.png?v=2 \`${CDN}/<path>\``;
  assert.deepEqual(references('feed/x.csv', text), ['a/1.jpg', 'a/2.jpg', 'b.png']);
});

test('resolves relative HTML attributes against the file, skips the rest', () => {
  const html = '<img src="c/1.jpg"><video poster="p.jpg"></video><a href="#x"><a href="https://example.com/y.jpg"><a href="/shop">';
  assert.deepEqual(references('fba/index.html', html), ['fba/c/1.jpg', 'fba/p.jpg']);
});

test('resolves relative Markdown links', () => {
  const md = '![x](youtube/a.jpg) [y](https://example.com) [z](#top)';
  assert.deepEqual(references('README.md', md), ['youtube/a.jpg']);
});

test('warns near a limit and on a large file, not below', () => {
  assert.deepEqual(sizeReport(new Map([['a', 1000]])).warnings, []);
  assert.equal(sizeReport(new Map([['a', LIMITS.file]])).warnings.length, 1);
  const many = new Map(Array.from({ length: 10 }, (_, i) => [`f${i}`, 14_000_000]));
  assert.equal(sizeReport(many).warnings.length, 1);
});
