/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'test', 'docs', 'chore', 'ci', 'style', 'perf'],
    ],
    // Messages are written in pt-BR, so casing rules do not apply.
    'subject-case': [0],
  },
}
