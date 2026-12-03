const { test } = require('node:test');
const assert = require('node:assert');
const { renderMarkdown } = require('../markdown.js');

test('raw HTML is escaped', () => {
  const out = renderMarkdown('<img src=x onerror=alert(1)>');
  assert.ok(!out.includes('<img'));
});
test('javascript: links and attribute breakouts are inert', () => {
  assert.ok(!renderMarkdown('[x](javascript:alert(1))').includes('href'));
  assert.ok(!renderMarkdown('[x](https://a.com/"onmouseover="y)').includes('"onmouseover="'));
});
test('code, bold and lists render', () => {
  const out = renderMarkdown('**hi**\n- a\n- b\n```py\nif a<b: pass\n```');
  assert.match(out, /<strong>hi<\/strong>/);
  assert.match(out, /<ul><li>a<\/li><li>b<\/li><\/ul>/);
  assert.match(out, /a&lt;b/);
});
