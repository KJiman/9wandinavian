module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'import'],
  extends: [
    'eslint:recommended',
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'plugin:import/warnings',
    'prettier',
  ],
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': [
      'warn',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    '@typescript-eslint/no-inferrable-types': 'off',
    '@typescript-eslint/no-use-before-define': 'off',
    'prefer-const': 'warn',
    'import/order': [
      'warn',
      {
        'newlines-between': 'never', // importグループごとに改行なし
        alphabetize: { order: 'asc' },
        // グループごとの並び順
        groups: [
          'builtin', // built-in module
          'external', // installed package
          'parent', // 親階層ファイル
          'sibling', // 子階層ファイル
          'index', // 同階層ファイル
          'object', // object
          'type', // 型のみ
        ],
        pathGroupsExcludedImportTypes: ['builtin', 'object'],
        pathGroups: [
          {
            pattern: '{@/**}',
            group: 'parent',
            position: 'before',
          },
        ],
      },
    ],
    'import/newline-after-import': 'warn',
    '@typescript-eslint/consistent-type-imports': [
      'warn',
      { prefer: 'type-imports' },
    ],
  },
  settings: {
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
    },
  },
}
