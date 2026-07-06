/**
 * Futuro: Java Mode (simulado → backend Spring Boot).
 * Stub preparado para extensão sem refatorar o core.
 */

export const JAVA_MODE = {
  enabled: false,
  label: 'Java (em breve)',
  description: 'Validação de sintaxe Java e execução via backend.',
};

/** Validação básica de sintaxe Java — apenas stub inicial. */
export function validateJavaSyntax(code) {
  const errors = [];

  if (!/\bclass\s+\w+/.test(code)) {
    errors.push('Uma classe Java precisa de: class NomeDaClasse { ... }');
  }
  if (!/\bpublic\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s*\w*\s*\)/.test(code)) {
    errors.push('Adicione o método main: public static void main(String[] args)');
  }

  return { ok: errors.length === 0, errors };
}

/** Futuro: POST /api/java/run com Spring Boot. */
export async function runJavaOnBackend(_code) {
  throw new Error('Backend Java ainda não configurado.');
}
