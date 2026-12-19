module.exports = ({
  collectCoverage: true,
  collectCoverageFrom: [
    '**/*.{js,jsx}', // Все `.js` и `.jsx`-файлы
    '!**/node_modules/**', // Исключить node_modules
    '!**/coverage/**', // Исключить папку coverage
  ],
  coverageThreshold: {
        "branches": 100,
        "functions": 100,
        "lines": 100
  },
});
