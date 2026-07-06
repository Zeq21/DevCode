import { runJavaScript, listenSandboxMessages } from './runner.js';
import { explainError } from './errors.js';
import { ConsolePanel } from './console-panel.js';
import { CodeEditor } from './editor.js';
import { EXERCISES, getExercise } from './exercises.js';

const btnRun = document.getElementById('btn-run');
const btnCheck = document.getElementById('btn-check');
const btnClearConsole = document.getElementById('btn-clear-console');
const sandbox = document.getElementById('sandbox');

const exerciseItems = document.getElementById('exercise-items');
const exercisePrompt = document.getElementById('exercise-prompt');
const exerciseFeedback = document.getElementById('exercise-feedback');

const mainEditor = new CodeEditor(document.getElementById('main-editor'));
const exerciseEditor = new CodeEditor(document.getElementById('exercise-editor'));
const consolePanel = new ConsolePanel(document.getElementById('console-output'));

let activeExercise = EXERCISES[0].id;

const STARTER_CODE = `// Escreva JavaScript e clique em RUN
let nome = "DevCode Studio";

console.log("Olá,", nome);
console.log("2 + 3 =", 2 + 3);
`;

// --- Navegação ---
document.querySelectorAll('.nav-btn:not([disabled])').forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    document.querySelectorAll('.nav-btn:not([disabled])').forEach((b) =>
      b.classList.toggle('active', b.dataset.view === view)
    );
    document.getElementById('view-editor').classList.toggle('active', view === 'editor');
    document.getElementById('view-exercises').classList.toggle('active', view === 'exercises');
    btnRun.style.display = view === 'editor' ? '' : 'none';
  });
});

// --- RUN ---
btnRun.addEventListener('click', () => {
  consolePanel.clear(true);
  runJavaScript(sandbox, mainEditor.getValue());
});

btnClearConsole.addEventListener('click', () => consolePanel.clear());

listenSandboxMessages({
  onLog: (...args) => consolePanel.log(...args),
  onWarn: (...args) => consolePanel.warn(...args),
  onConsoleError: (...args) => {
    const msg = args.join(' ');
    const info = explainError(msg);
    consolePanel.error(info.technical, info.explain, info.hint);
  },
  onRuntimeError: (message) => {
    const info = explainError(message);
    consolePanel.error(info.technical, info.explain, info.hint);
  },
});

// --- Exercícios ---
function renderExerciseList() {
  exerciseItems.innerHTML = EXERCISES.map(
    (ex) => `<li data-id="${ex.id}" class="${ex.id === activeExercise ? 'active' : ''}">${ex.title}</li>`
  ).join('');

  exerciseItems.querySelectorAll('li').forEach((li) => {
    li.addEventListener('click', () => loadExercise(li.dataset.id));
  });
}

function loadExercise(id) {
  activeExercise = id;
  const ex = getExercise(id);
  exercisePrompt.innerHTML = `<strong>${ex.title}</strong><p>${ex.prompt}</p>`;
  exerciseEditor.setValue(ex.starter);
  exerciseFeedback.textContent = '';
  exerciseFeedback.className = 'exercise-feedback';
  renderExerciseList();
}

btnCheck.addEventListener('click', () => {
  const ex = getExercise(activeExercise);
  const result = ex.check(exerciseEditor.getValue());
  exerciseFeedback.textContent = result.msg;
  exerciseFeedback.className = 'exercise-feedback ' + (result.ok ? 'ok' : 'fail');
});

// Atalho: Ctrl+Enter para RUN
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter' && document.getElementById('view-editor').classList.contains('active')) {
    e.preventDefault();
    btnRun.click();
  }
});

// --- Init ---
mainEditor.setValue(STARTER_CODE);
renderExerciseList();
loadExercise(EXERCISES[0].id);

// Executar código inicial automaticamente
setTimeout(() => btnRun.click(), 100);
