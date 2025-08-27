import { defineStore } from 'pinia';
import { API_ROUTES, client } from '../api';
import { ref } from 'vue';
import { v4 as uuidv4 } from 'uuid';
export const useCategoriesStore = defineStore('Categories', () => {
  const categories = ref([]);

  async function fetchCategories() {
    const { data } = await client().get(API_ROUTES.categories);
    categories.value = data;
  }

  async function createCategory() {
    const { data } = await client().post(API_ROUTES.categories, {
      name: 'новая категория',
      alias: uuidv4(),
    });
    categories.value.push(data);
  }

  async function updateCategory(name, alias, id) {
    await client().put(API_ROUTES.categories + `/` + id, {
      name,
      alias,
    });
    fetchCategories();
  }

  async function deleteCategory(id) {
    await client().delete(API_ROUTES.categories + `/` + id);
    fetchCategories();
  }

  function getCategoryByAlias(alias) {
    if (typeof alias == 'string') {
      return categories.value.find((c) => c.alias == alias);
    }
    return;
  }

  return {
    categories,
    fetchCategories,
    createCategory,
    getCategoryByAlias,
    updateCategory,
    deleteCategory,
  };
});
