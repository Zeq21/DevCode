import { highlightJS } from './highlighter.js';

/**
 * Editor VS Code-like: line numbers + syntax highlight + scroll sincronizado.
 */
export class CodeEditor {
  constructor(container) {
    container.innerHTML = `
      <div class="line-numbers-gutter" aria-hidden="true">
        <pre class="line-numbers-inner">1</pre>
      </div>
      <div class="editor-scroll">
        <pre class="code-highlight" aria-hidden="true"><code></code></pre>
        <textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
      </div>
    `;

    this.wrapper = container;
    this.gutter = container.querySelector('.line-numbers-gutter');
    this.lineNumbersEl = container.querySelector('.line-numbers-inner');
    this.scrollArea = container.querySelector('.editor-scroll');
    this.textarea = container.querySelector('textarea');
    this.codeEl = container.querySelector('code');
    this.highlightEl = container.querySelector('.code-highlight');

    this.textarea.addEventListener('input', () => this.refresh());
    this.textarea.addEventListener('scroll', () => this.syncScroll());
    this.textarea.addEventListener('keydown', (e) => this.handleKeydown(e));
  }

  refresh() {
    this.updateLineNumbers();
    this.codeEl.innerHTML = highlightJS(this.textarea.value) + '\n';
  }

  updateLineNumbers() {
    const lineCount = Math.max(1, this.textarea.value.split('\n').length);
    const numbers = Array.from({ length: lineCount }, (_, i) => i + 1).join('\n');
    this.lineNumbersEl.textContent = numbers;
    this.gutter.style.minWidth = `${Math.max(40, String(lineCount).length * 10 + 24)}px`;
  }

  syncScroll() {
    this.gutter.scrollTop = this.textarea.scrollTop;
    this.highlightEl.scrollTop = this.textarea.scrollTop;
    this.highlightEl.scrollLeft = this.textarea.scrollLeft;
  }

  handleKeydown(e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart: start, selectionEnd: end, value } = this.textarea;
      this.textarea.value = value.slice(0, start) + '  ' + value.slice(end);
      this.textarea.selectionStart = this.textarea.selectionEnd = start + 2;
      this.refresh();
    }
  }

  getValue() {
    return this.textarea.value;
  }

  setValue(code) {
    this.textarea.value = code;
    this.refresh();
  }

  focus() {
    this.textarea.focus();
  }
}
