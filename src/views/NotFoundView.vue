<script setup>
import { useRouter } from 'vue-router';
import Button from '../components/Button.vue';

const router = useRouter();

function redirectMain() {
  router.push({ name: 'main' });
}
</script>

<template>
  <div class="notFound">
    <h1 class="notFound__title">404</h1>
    <Button @click="redirectMain">На главную</Button>
  </div>
</template>

<style scoped>
.notFound {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 25px;
}

.notFound__title {
  font-size: 128px;
  font-weight: 700;
}
</style>
