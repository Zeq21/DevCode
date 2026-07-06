/**
 * Syntax highlight leve estilo VS Code — sem dependências externas.
 */

const KEYWORDS = new Set([
  'break', 'case', 'catch', 'const', 'continue', 'default', 'do', 'else',
  'finally', 'for', 'function', 'if', 'let', 'return', 'switch', 'try',
  'var', 'while', 'new', 'typeof', 'class', 'extends', 'import', 'export',
  'from', 'async', 'await', 'of', 'in', 'delete', 'void', 'this',
  'true', 'false', 'null', 'undefined',
]);

const BUILTINS = new Set(['console', 'Math', 'JSON', 'Array', 'Object', 'String', 'Number']);

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightJS(code) {
  let out = '';
  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1];

    // Comentário de linha
    if (ch === '/' && next === '/') {
      let end = code.indexOf('\n', i);
      if (end === -1) end = len;
      out += `<span class="hl-comment">${escapeHtml(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }

    // Comentário de bloco
    if (ch === '/' && next === '*') {
      const end = code.indexOf('*/', i + 2);
      const sliceEnd = end === -1 ? len : end + 2;
      out += `<span class="hl-comment">${escapeHtml(code.slice(i, sliceEnd))}</span>`;
      i = sliceEnd;
      continue;
    }

    // Strings
    if (ch === '"' || ch === "'" || ch === '`') {
      let j = i + 1;
      while (j < len) {
        if (code[j] === '\\') { j += 2; continue; }
        if (code[j] === ch) { j++; break; }
        j++;
      }
      out += `<span class="hl-string">${escapeHtml(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Números
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < len && /[0-9.xXeE+\-]/.test(code[j])) j++;
      out += `<span class="hl-number">${escapeHtml(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Identificadores
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i;
      while (j < len && /[\w$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      let cls = 'hl-text';
      if (KEYWORDS.has(word)) cls = 'hl-keyword';
      else if (BUILTINS.has(word)) cls = 'hl-builtin';
      out += `<span class="${cls}">${escapeHtml(word)}</span>`;
      i = j;
      continue;
    }

    out += escapeHtml(ch);
    i++;
  }

  return out;
}
