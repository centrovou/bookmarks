import { defineStore } from 'pinia';
import { API_ROUTES, client } from '../api';
import { ref } from 'vue';

export const useBookmarksStore = defineStore('bookmarks', () => {
  const bookmarks = ref([]);

  async function fetchBookmarks(categoryId) {
    const { data } = await client().get(API_ROUTES.bookmarks.get(categoryId));
    bookmarks.value = data;
  }

  async function deleteBookmark(id, categoryId) {
    await client().delete(API_ROUTES.bookmarks.delete(id));
    fetchBookmarks(categoryId);
  }

  async function addBookMark(url, category_id) {
    const { data } = await client().post(API_ROUTES.bookmarks.create, {
      url,
      category_id,
    });
    bookmarks.value.push(data);
  }

  return { bookmarks, fetchBookmarks, deleteBookmark, addBookMark };
});
