# vue-resizables

<img src="./assets/logo.svg" width="100" height="100" alt="logo" />

Resize elements and build split panels in Vue 3.

## Quick start

```bash
pnpm add vue-resizables
```

This example uses plain inline styles. Drag the right or bottom edge to resize
the panel. Set the initial size on `Resizable`, and keep a single child that
fills it.

```vue
<script setup lang="ts">
import { Resizable } from 'vue-resizables'
</script>

<template>
  <Resizable
    style="width: 320px; height: 180px; background: #eee"
    :config="{ edge: { right: true, bottom: true } }"
  >
    <div style="width: 100%; height: 100%">
      Drag an edge to resize
    </div>
  </Resizable>
</template>
```

See the [docs](https://vue-resizables.vercel.app/) for split panels,
`vResizable`, `useResizable`, and configuration options.

## License

MIT
