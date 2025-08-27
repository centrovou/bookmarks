<script setup></script>

<template>
  <div class="index__wrapper">
    <h1 class="index__title">Добро пожаловать в Bookmarkly!</h1>
    <span class="index__subtitle">
      Чтобы начать пользоваться выберите категорию закладок или создайте новую.
    </span>
  </div>
</template>

<style scoped>

.index__wrapper {
 display: flex;
 flex-direction: column;
 justify-content: center;
 align-items: center;
 gap: 25px;
 min-height: 50vh;
}
.index__title {
 font-size: 24px;
 font-weight: 500;
}
.index__subtitle {
font-size: 16px;
font-weight: 400;
}
</style>
