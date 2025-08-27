<script setup>
import { useRouter } from 'vue-router';
import Button from '../components/Button.vue';
import InputString from '../components/InputString.vue';
import { ref, watch } from 'vue';
import { useAuthStore } from '../stores/auth.store';

const form = ref({
  email: '',
  password: '',
});

const router = useRouter();
const authStore = useAuthStore();

watch(
  () => authStore.getToken,
  () => {
    if (authStore.getToken) {
      router.push({ name: 'main' });
    }
  },
);

function onSubmit(event) {
  event.preventDefault();
  if (!form.value.email || !form.value.password) {
    return;
  }
  authStore.login(form.value.email, form.value.password);
  form.value = {};
}
</script>
<template>
  <div class="auth">
    <div class="zxc">
      <span>email:a@a.ru</span>
      <span>password: 1</span>
    </div>
    <h1 class="auth__title">Bookmarkly</h1>

    <form class="form__auth" @submit="onSubmit">
      <InputString v-model="form.email" placeholder="Email" />
      <InputString
        v-model="form.password"
        placeholder="Password"
        type="password"
      />
      <Button type="submit">Вход</Button>
    </form>
  </div>
</template>

<style scoped>
.zxc {
  display: flex;
  flex-direction: column;
}
.form__auth {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
}
.auth {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 25px;
}

.auth__title {
  font-size: 52px;
  font-weight: 700;
}

.auth__button {
  cursor: pointer;
}
</style>
