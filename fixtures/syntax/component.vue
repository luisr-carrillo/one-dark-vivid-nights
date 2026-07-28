<script setup lang="ts">
const VUE_MESSAGE = 'Hello from Vue'
</script>

<template>
  <main class="card" :aria-label="VUE_MESSAGE">
    {{ VUE_MESSAGE }}
  </main>
</template>
