export default {
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  moduleNameMapper: {
    '\\.(css)$': '<rootDir>/src/test/styleMock.cjs',
    '^@fontsource': '<rootDir>/src/test/styleMock.cjs',
  },
  transform: {
    '^.+\\.(ts|tsx|js|jsx)$': [
      'ts-jest',
      {
        diagnostics: { ignoreCodes: [1343] },
        tsconfig: {
          module: 'commonjs',
          jsx: 'react-jsx',
          esModuleInterop: true,
          allowSyntheticDefaultImports: true,
          verbatimModuleSyntax: false,
          moduleResolution: 'node',
          types: ['jest', 'node', '@testing-library/jest-dom', 'vite/client'],
        },
      },
    ],
  },
  testMatch: ['**/__tests__/**/*.test.ts?(x)'],
};
