// SPDX-License-Identifier: MIT
// Copyright 2026 Nicolas Moreno
/** What `@zarel-ai/openapi` ships is exactly the OpenAPI documents it carries in `documents/`, byte for byte. */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const PACKAGE = resolve(__dirname, '..');

describe('the published OpenAPI documents are the carried ones', () => {
    let staged: string;

    beforeAll(() => {
        staged = mkdtempSync(join(tmpdir(), 'openapi-package-'));
        const run = spawnSync('node', ['build.mjs', '--out', staged], { cwd: PACKAGE, encoding: 'utf8' });
        expect(run.status).toBe(0);
    });
    afterAll(() => rmSync(staged, { recursive: true, force: true }));

    it('carries the platform, runtime and contract documents', () => {
        expect(readdirSync(join(PACKAGE, 'documents')).sort()).toEqual(['contract-openapi-v1.yaml', 'platform-openapi.yaml', 'runtime-openapi-v1.yaml']);
    });

    it('holds each carried document byte for byte and nothing else', () => {
        const carried = readdirSync(join(PACKAGE, 'documents')).sort();
        expect(readdirSync(staged).sort()).toEqual(carried);
        for (const name of carried) expect(readFileSync(join(staged, name), 'utf8')).toBe(readFileSync(join(PACKAGE, 'documents', name), 'utf8'));
    });

    it('holds OpenAPI 3 documents', () => {
        for (const name of readdirSync(staged)) expect(readFileSync(join(staged, name), 'utf8')).toMatch(/^openapi:\s*["']?3\./m);
    });
});
