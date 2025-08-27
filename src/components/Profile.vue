<script setup>
import { onMounted } from 'vue';
import { useProfileStore } from '../stores/profile.store';
import { RouterLink } from 'vue-router';

const proflieStore = useProfileStore();

onMounted(() => {
  proflieStore.fetchProfile();
});
</script>

<template>
  <div class="profile">
    <RouterLink to="/main">
      <img class="img" src="../assets/avatar.svg" alt="изооброжиние"
    /></RouterLink>
    <div class="profile__title">
      Привет, <strong>{{ proflieStore.profile?.name }}!</strong>
    </div>
  </div>
</template>

<style scoped>
.profile {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 40px;
}

.profile__title {
  font-size: 18px;
  font-weight: 700;
}

.img {
  width: 80px;
  aspect-ratio: 1;
}
</style>
