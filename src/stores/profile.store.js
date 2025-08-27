import { defineStore } from 'pinia';
import { API_ROUTES, client } from '../api';
import { ref } from 'vue';

export const useProfileStore = defineStore('profile', () => {
  const profile = ref('');

  async function fetchProfile() {
    const { data } = await client().get(API_ROUTES.profile);
    profile.value = data;
  }

  return { profile, fetchProfile };
});
