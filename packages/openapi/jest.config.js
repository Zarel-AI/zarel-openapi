// SPDX-License-Identifier: MIT
// Copyright 2026 Nicolas Moreno
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    // This package is a public repository snapshot, so it cannot take the root preset of the monorepo
    // (`lint-a-public-repository-is-self-contained`). ts-jest compiles the tests under `tsconfig.test.json`,
    // the same program that type-checks them.
    transform: {
        '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.test.json' }],
    },
    testEnvironment: 'node',
    roots: ['<rootDir>/tests'],
    testMatch: ['**/*.test.ts'],
    moduleFileExtensions: ['ts', 'js', 'json'],
    passWithNoTests: true,
};
