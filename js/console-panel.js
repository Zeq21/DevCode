/**
 * Console interno da IDE — substitui o console do navegador.
 */

export class ConsolePanel {
  constructor(outputEl) {
    this.outputEl = outputEl;
    this.showEmpty();
  }

  clear(silent = false) {
    this.outputEl.innerHTML = '';
    if (!silent) this.showEmpty();
  }

  showEmpty() {
    if (!this.outputEl.children.length) {
      this.outputEl.innerHTML = '<div class="console-empty">Execute o código com RUN — o resultado aparece aqui.</div>';
    }
  }

  _removeEmpty() {
    const empty = this.outputEl.querySelector('.console-empty');
    if (empty) empty.remove();
  }

  log(...args) {
    this._removeEmpty();
    const line = document.createElement('div');
    line.className = 'console-line console-line--log';
    line.textContent = args.map(formatValue).join(' ');
    this.outputEl.appendChild(line);
    this.scrollToBottom();
  }

  warn(...args) {
    this._removeEmpty();
    const line = document.createElement('div');
    line.className = 'console-line console-line--warn';
    line.textContent = args.map(formatValue).join(' ');
    this.outputEl.appendChild(line);
    this.scrollToBottom();
  }

  error(technical, explain, hint) {
    this._removeEmpty();
    const line = document.createElement('div');
    line.className = 'console-line console-line--error';
    line.innerHTML = `
      <div class="console-tech">✕ ${escapeHtml(technical)}</div>
      <div class="console-explain">${escapeHtml(explain)}</div>
      <div class="console-hint">💡 ${escapeHtml(hint)}</div>
    `;
    this.outputEl.appendChild(line);
    this.scrollToBottom();
  }

  info(message) {
    this._removeEmpty();
    const line = document.createElement('div');
    line.className = 'console-line console-line--info';
    line.textContent = message;
    this.outputEl.appendChild(line);
    this.scrollToBottom();
  }

  scrollToBottom() {
    this.outputEl.scrollTop = this.outputEl.scrollHeight;
  }
}

function formatValue(v) {
  if (typeof v === 'object') {
    try { return JSON.stringify(v); } catch { return String(v); }
  }
  return String(v);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
