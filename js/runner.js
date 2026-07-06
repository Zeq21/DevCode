/**
 * Execução segura de JavaScript no iframe sandbox.
 * Intercepta console.log/error/warn e envia via postMessage.
 */

const MSG = 'DEVCODE';

export function runJavaScript(sandboxIframe, code) {
  const wrapped = `
    (function() {
      var send = function(kind, args) {
        parent.postMessage({
          type: '${MSG}',
          kind: kind,
          data: args.map(function(a) {
            if (typeof a === 'object') {
              try { return JSON.stringify(a); } catch(e) { return String(a); }
            }
            return String(a);
          })
        }, '*');
      };

      console.log = function() { send('log', Array.prototype.slice.call(arguments)); };
      console.error = function() { send('error', Array.prototype.slice.call(arguments)); };
      console.warn = function() { send('warn', Array.prototype.slice.call(arguments)); };

      window.onerror = function(msg, url, line) {
        send('runtime-error', [String(msg), line || 0]);
        return true;
      };

      try {
        ${code}
      } catch (e) {
        send('runtime-error', [e.name + ': ' + e.message, e.lineNumber || 0]);
      }
    })();
  `;

  sandboxIframe.srcdoc = `<!DOCTYPE html><html><body><script>${wrapped}<\/script></body></html>`;
}

export function listenSandboxMessages(handlers) {
  function onMessage(event) {
    const msg = event.data;
    if (msg?.type !== MSG) return;

    switch (msg.kind) {
      case 'log':
        handlers.onLog?.(...msg.data);
        break;
      case 'error':
        handlers.onConsoleError?.(...msg.data);
        break;
      case 'warn':
        handlers.onWarn?.(...msg.data);
        break;
      case 'runtime-error':
        handlers.onRuntimeError?.(msg.data[0], msg.data[1]);
        break;
    }
  }

  window.addEventListener('message', onMessage);
  return () => window.removeEventListener('message', onMessage);
}
