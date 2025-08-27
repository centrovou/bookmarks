<script setup>
import { onMounted } from 'vue';
import { useCategoriesStore } from '../stores/categories.store';
import ButtonIcon from './ButtonIcon.vue';
import IconPlus from '../icons/iconPlus.vue';
import Button from './Button.vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth.store';

const categoriesStore = useCategoriesStore();
const authStore = useAuthStore();
onMounted(() => {
  categoriesStore.fetchCategories();
});

const router = useRouter();

function logut() {
  router.push({ name: 'auth' });
  authStore.clearToken();
}
</script>

<template>
  <div>
    <ul class="categoty-list">
      <Button class="buttons" @click="logut">Выход</Button>
      <li
        class="category-item"
        v-for="item in categoriesStore.categories"
        :key="item.id"
      >
        <RouterLink :to="`/main/${item.alias}`" active-class="active-link">
          <span>{{ item.name }}</span>
        </RouterLink>
      </li>
      <ButtonIcon @click="categoriesStore.createCategory">
        <IconPlus />
      </ButtonIcon>
    </ul>
  </div>
</template>

<style scoped>
.buttons {
  padding: 5px;
}
.categoty-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.category-item {
  width: 250px;
  height: 30px;
}
.category-item a {
  color: rgba(255, 255, 255, 0.705);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s ease;
}

.category-item .active-link {
  font-size: 20px;
  color: white;
}
.category-item a:hover {
  font-weight: 700;
  font-size: 20px;
  color: white;
}

.active-link {
  font-weight: 700;
  font-size: 20px;
  color: white;
}
</style>
