// Minimal, XSS-safe markdown renderer: all input is HTML-escaped before any tags are added.
function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderMarkdown(text) {
  const blocks = [];
  const stash = html => `\u0000${blocks.push(html) - 1}\u0000`;
  let s = String(text).replace(/\u0000/g, '')
    .replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) =>
      stash(`<pre><code class="lang-${lang}">${escapeHtml(code.trim())}</code></pre>`))
    .replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));
  s = escapeHtml(s)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s][^*\n]*)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h5>$1</h5>')
    .replace(/^## (.+)$/gm, '<h4>$1</h4>')
    .replace(/^# (.+)$/gm, '<h3>$1</h3>')
    .replace(/^(?:[*-]|\d+\.) (.+)$/gm, '<li>$1</li>')
    .replace(/(?:<li>.*<\/li>\n?)+/g, m => `<ul>${m.replace(/\n/g, '')}</ul>`)
    .replace(/\n/g, '<br>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[i]);
}

if (typeof module !== 'undefined') module.exports = { escapeHtml, renderMarkdown };
