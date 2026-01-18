<template>
  <p :class="cn('text-sm text-muted-foreground', $attrs.class as any)" v-bind="$attrs">
    <slot />
  </p>
</template>

<script setup lang="ts">
import { cn } from '../../lib/utils'
</script>