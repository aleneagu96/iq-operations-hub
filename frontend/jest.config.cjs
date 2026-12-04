const { createEsmPreset } = require('jest-preset-angular/presets');

module.exports = {
  ...createEsmPreset(),
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
};
