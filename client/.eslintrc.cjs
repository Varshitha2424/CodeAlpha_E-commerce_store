module.exports = {
  root: true,

  env: {
    browser: true,
    es2020:  true,
    node:    true,
  },

  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],

  ignorePatterns: ['dist', '.eslintrc.cjs'],

  parserOptions: {
    ecmaVersion:    'latest',
    sourceType:     'module',
    ecmaFeatures: {
      jsx: true,
    },
  },

  settings: {
    react: {
      version: '18.2',
    },
  },

  plugins: ['react-refresh'],

  rules: {
    // Disabled — flags async functions called in useEffect as false positives
    'react-hooks/set-state-in-effect':              'off',

    // Disabled — false positives for data-fetching useEffects
    'react-hooks/exhaustive-deps':                  'off',

    // Disabled — custom hooks (useAuth, useCart) are not components
    'react-refresh/only-export-components':         'off',

    // Disabled — allow console.log during development
    'no-console':                                   'off',

    // Warn only — allow unused vars with _ prefix
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

    // Disabled — no PropTypes needed in this project
    'react/prop-types':                             'off',
  },
};