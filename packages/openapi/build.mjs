// SPDX-License-Identifier: MIT
// Copyright 2026 Nicolas Moreno
/**
 * Build `@zarel-ai/openapi`: the engine's published OpenAPI documents, laid out in `dist/`.
 *
 * The documents are this package's own `documents/`, authored there and their one copy: a public repository builds from what it
 * carries and reads nothing outside its root, and the engine's gates, tests and codegen read these same files. `dist/` is never tracked.
 *
 * Usage: node build.mjs [--out <dir>]
 */
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const out = resolve(here, outIndex >= 0 ? args[outIndex + 1] : 'dist');
const documents = readdirSync(resolve(here, 'documents')).filter((n) => n.endsWith('.yaml')).sort();

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const name of documents) cpSync(resolve(here, 'documents', name), resolve(out, name));
console.log(`Laid ${documents.length} OpenAPI document(s) out in ${out}`);
