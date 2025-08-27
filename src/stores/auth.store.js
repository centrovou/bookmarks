import { defineStore } from 'pinia';
import { API_ROUTES, client } from '../api';
import { computed, ref } from 'vue';

const TOKEN_STORE_KEY = 'token-store';

export const useAuthStore = defineStore('auth', () => {
  const token = ref('');

  const initialValue = localStorage.getItem(TOKEN_STORE_KEY);

  if (initialValue) {
    token.value = initialValue;
  }

  function clearToken() {
    token.value = undefined;
    localStorage.removeItem(TOKEN_STORE_KEY);
  }
  const getToken = computed(() => token.value);

  async function login(email, password) {
    const { data } = await client().post(API_ROUTES.auth.login, {
      email,
      password,
    });
    setToken(data.token);
  }

  function setToken(newToken) {
    token.value = newToken;
    localStorage.setItem(TOKEN_STORE_KEY, token);
  }

  return { token, login, getToken, clearToken };
});
