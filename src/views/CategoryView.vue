<script setup>
import { useRoute } from 'vue-router';
import { useCategoriesStore } from '../stores/categories.store';
import { onMounted, ref, watch } from 'vue';
import { useBookmarksStore } from '../stores/bookmark.store';
import CategoryHeader from '../components/CategoryHeader.vue';
import BookMarkCard from '../components/BookMarkCard.vue';
import BookMarkAdd from '../components/BookMarkAdd.vue';

const route = useRoute();

const categoryState = useCategoriesStore();
const bookmarkStore = useBookmarksStore();
const category = ref();

onMounted(() => {
  category.value = categoryState.getCategoryByAlias(route.params.alias);
  if (category.value) {
    bookmarkStore.fetchBookmarks(category.value.id);
  }
});

watch(
  () => ({
    alias: route.params.alias,
    categories: categoryState.categories,
  }),
  (data) => {
    category.value = categoryState.getCategoryByAlias(data.alias);
    if (category.value) {
      bookmarkStore.fetchBookmarks(category.value.id);
    }
  },
  { immediate: true },
);
console.log(category.value);
</script>

<template>
  <CategoryHeader v-if="category" :category="category" />
  <div class="category_list">
    <BookMarkCard
      v-for="item in bookmarkStore.bookmarks"
      :key="item.id"
      v-bind="item"
    />
    <BookMarkAdd v-if="category" :category_id="category.id" />
  </div>
</template>

<style scoped>
.category_list {
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  flex-wrap: wrap;
  grid-auto-rows: min-content;
}
</style>
