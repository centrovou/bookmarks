<script setup>
import { ref } from 'vue';
import IconDeleteBook from '../icons/IconDeleteBook.vue';
import IconLink from '../icons/IconLink.vue';
import { useBookmarksStore } from '../stores/bookmark.store';
import ButtonIconBig from './ButtonIconBig.vue';
import PopupConfirm from './PopupConfirm.vue';

const { id, title, image, url, category_id } = defineProps({
  id: Number,
  title: String,
  url: String,
  image: String,
  category_id: Number,
});

const isOpen = ref(false);

const bookmarkStore = useBookmarksStore();

function linkBlank() {
  window.open(url, '_blank');
}

function deleteBookmark() {
  bookmarkStore.deleteBookmark(id, category_id);
  isOpen.value = false;
}

function handleCancel() {
  isOpen.value = false;
}
</script>

<template>
  <div class="bookmark-card">
    <div
      class="bookmark-img"
      :style="{ backgroundImage: `url('${image}')` }"
    ></div>
    <div class="bookmark__title">
      <span>{{ title }}</span>
    </div>
    <div class="bookmark-footer">
      <ButtonIconBig @click="isOpen = !isOpen">
        <IconDeleteBook />
      </ButtonIconBig>
      <ButtonIconBig @click="linkBlank">
        <IconLink />
      </ButtonIconBig>
    </div>
   
  </div> <PopupConfirm
      text="хотите удалить закладку?"
      :isOpen="isOpen"
      @ok="deleteBookmark"
      @cancel="handleCancel"
    />
</template>

<style scoped>
.bookmark-card {
  width: 100%;
  border-radius: 30px;
  background: #1c1c1c;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-shadow: 0 10px 10px 0 rgba(245, 245, 247, 0.1);
  justify-content: space-between;
}

.bookmark__title {
  font-size: 16px;
}
.bookmark-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bookmark-img {
  min-height: 160px;
  border-radius: 20px;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
</style>
