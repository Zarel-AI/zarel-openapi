# zarel-openapi

The OpenAPI documents of [Zarel](https://zarel.ai), a platform for building AI agents.
What the agent can do and who authorizes it is in a contract, and an engine checks each action against it before it runs: code, not AI.

| package | what it is |
|---|---|
| [`@zarel-ai/openapi`](packages/openapi) | The platform surface, the runtime plane and the contract plane, as the YAML documents the engine publishes. |

The documents are authored in the engine's development repository; a release of this one carries the current copy.

## Building and testing

```bash
cd packages/openapi
npm install
npm test
npm run build
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every commit needs a `Signed-off-by:` line, under the
[Developer Certificate of Origin](DCO).

## License

MIT © 2026 Nicolas Moreno. See [LICENSE](LICENSE).
