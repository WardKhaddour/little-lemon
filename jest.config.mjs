export default {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest', // transform JS/TS with babel-jest
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-router-dom)/)', // allow transforming ESM deps
  ],
  moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
}
