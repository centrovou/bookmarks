<script setup>
import CategoryList from '../components/CategoryList.vue';
import Profile from '../components/Profile.vue';
</script>

<template>
  <div class="app">
    <div>
      <Profile />
      <nav class="nav">
        <CategoryList />
      </nav>
    </div>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  gap: 200px;
  max-width: 1450px;
  min-height: calc(100vh - 140px);
  margin: 140px auto 0 auto;
}

.nav {
  min-width: 200px;
  display: flex;
  flex-direction: column;
}
main {
 width: 100%;
}
</style>
