/**
 * Exercícios guiados — validação simples e feedback direto.
 */

export const EXERCISES = [
  {
    id: 'var-nome',
    title: '1. Criar variável',
    prompt: 'Declare uma variável <code>let nome = "Maria"</code> e exiba no console com <code>console.log(nome)</code>.',
    starter: 'let nome = "Maria";\nconsole.log(nome);',
    check(code) {
      if (!/\blet\s+nome\s*=/.test(code)) {
        return { ok: false, msg: '❌ Use: let nome = "..."' };
      }
      if (!/console\.log\s*\(\s*nome\s*\)/.test(code)) {
        return { ok: false, msg: '❌ Adicione console.log(nome)' };
      }
      return { ok: true, msg: '✅ Correto! Variável declarada e usada.' };
    },
  },
  {
    id: 'func-soma',
    title: '2. Função soma',
    prompt: 'Crie <code>function soma(a, b)</code> que retorne a + b. Teste com <code>console.log(soma(2, 3))</code> — deve dar 5.',
    starter: 'function soma(a, b) {\n  // seu código\n}\n\nconsole.log(soma(2, 3));',
    check(code) {
      if (!/function\s+soma\s*\(/.test(code)) {
        return { ok: false, msg: '❌ Crie a função soma(a, b)' };
      }
      try {
        const result = new Function(`${code}; return soma(2, 3);`)();
        if (result !== 5) {
          return { ok: false, msg: '❌ soma(2, 3) deve retornar 5' };
        }
      } catch {
        return { ok: false, msg: '❌ Erro de sintaxe no código' };
      }
      return { ok: true, msg: '✅ Correto! Função soma funcionando.' };
    },
  },
  {
    id: 'if-else',
    title: '3. if/else',
    prompt: 'Com <code>let n = 7</code>, use if/else para logar "par" ou "ímpar" no console.',
    starter: 'let n = 7;\n\n// use if/else aqui\n',
    check(code) {
      if (!/\bif\s*\(/.test(code)) {
        return { ok: false, msg: '❌ Use a estrutura if' };
      }
      if (!/\belse\b/.test(code)) {
        return { ok: false, msg: '❌ Adicione o else' };
      }
      if (!/\bn\s*%\s*2/.test(code)) {
        return { ok: false, msg: '❌ Use n % 2 para verificar paridade' };
      }
      return { ok: true, msg: '✅ Correto! Estrutura if/else usada.' };
    },
  },
  {
    id: 'switch',
    title: '4. switch',
    prompt: 'Com <code>let dia = 3</code>, use switch para logar o nome do dia (1=Dom, 2=Seg, 3=Ter...).',
    starter: 'let dia = 3;\n\n// use switch aqui\n',
    check(code) {
      if (!/\bswitch\s*\(/.test(code)) {
        return { ok: false, msg: '❌ Use a estrutura switch' };
      }
      if (!/\bcase\s+3\b/.test(code)) {
        return { ok: false, msg: '❌ Adicione case 3:' };
      }
      if (!/\bbreak\b/.test(code)) {
        return { ok: false, msg: '❌ Não esqueça do break em cada case' };
      }
      return { ok: true, msg: '✅ Correto! Switch implementado.' };
    },
  },
];

export function getExercise(id) {
  return EXERCISES.find((ex) => ex.id === id);
}
