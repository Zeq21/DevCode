/**
 * Traduz erros JavaScript para linguagem simples em português.
 */

const ERROR_RULES = [
  {
    test: (msg) => msg.includes('ReferenceError') && /(\w+) is not defined/.test(msg),
    explain: (msg) => {
      const name = msg.match(/(\w+) is not defined/)?.[1] ?? 'variável';
      return {
        explain: `Você tentou usar "${name}", mas ela não existe.`,
        hint: 'Verifique se declarou a variável com let, const ou var antes de usá-la.',
      };
    },
  },
  {
    test: (msg) => msg.includes('SyntaxError'),
    explain: () => ({
      explain: 'Há um erro de sintaxe — algo está escrito de forma inválida.',
      hint: 'Confira parênteses (), chaves {}, colchetes [] e aspas "".',
    }),
  },
  {
    test: (msg) => msg.includes('TypeError') && /(\w+) is not a function/.test(msg),
    explain: (msg) => {
      const name = msg.match(/(\w+) is not a function/)?.[1] ?? 'valor';
      return {
        explain: `"${name}" não é uma função — você tentou chamá-la como função.`,
        hint: 'Confira se o nome está correto e se você realmente criou a função.',
      };
    },
  },
  {
    test: (msg) => msg.includes('TypeError'),
    explain: () => ({
      explain: 'Você usou um valor de forma incorreta (tipo errado).',
      hint: 'Verifique se a variável tem o tipo esperado (número, string, array, etc.).',
    }),
  },
];

export function explainError(message) {
  for (const rule of ERROR_RULES) {
    if (rule.test(message)) {
      return { technical: message, ...rule.explain(message) };
    }
  }

  return {
    technical: message,
    explain: 'Ocorreu um erro ao executar seu código.',
    hint: 'Leia a mensagem acima e revise a linha indicada.',
  };
}
