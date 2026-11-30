const nextJest = require('next/jest')

// next.config.js 와 .env 를 읽어 SWC 변환을 사용하는 Jest 설정을 만든다.
const createJestConfig = nextJest({ dir: './' })

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/test/mocks.ts',
    // tsconfig paths 와 동일한 별칭
    '^@(components|pages|styles|hooks|constants|stores|service|libs|utils)(/.*)?$':
      '<rootDir>/src/$1$2',
    '^public/(.*)$': '<rootDir>/public/$1',
  },
}

module.exports = createJestConfig(customJestConfig)
