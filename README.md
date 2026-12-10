# lean-string-case

> Typed, zero-dependency TypeScript helper library for string case (ccfa6b).

## Overview

A strongly-typed, tree-shakeable collection of `string-case` helpers (`v1.3.2`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@finnhicks52/lean-string-case";

const batches = chunk(["foxtrot", "beacon", "cache"], 2);
const cleaned = compact(["foxtrot", null, "beacon", undefined]);
const tags = unique(["foxtrot", "foxtrot", "cache"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT © 2026 finnhicks52
