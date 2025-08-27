<script setup>
const data = defineModel();
</script>

<template>
  <input v-model="data" class="input-string" />
</template>

<style scoped>
.input-string {
  border: none;
  border-bottom: 1px solid white;
  font-size: 24px;
  background: inherit;
 width: 200px;
}
</style>
