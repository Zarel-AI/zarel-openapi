# @zarel-ai/openapi

The engine's OpenAPI documents — the platform surface (`platform-openapi.yaml`), the runtime plane
(`runtime-openapi-v1.yaml`) and the contract plane (`contract-openapi-v1.yaml`) — published to npm. The console and the
website's docs are held against them: a repository that consumes the engine pins this package like any other
artifact, and never copies a document.

```
npm install --save-dev @zarel-ai/openapi
# node_modules/@zarel-ai/openapi/dist/{platform-openapi.yaml,runtime-openapi-v1.yaml,contract-openapi-v1.yaml}
```

The documents are the package's own `documents/`; `npm run build` lays them out in `dist/`. The engine authors them
and a release of this repository carries the current copy.
